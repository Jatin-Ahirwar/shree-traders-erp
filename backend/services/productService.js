const mongoose = require("mongoose");
const Product = require("../models/Product");
const StockMovement = require("../models/StockMovement");
const ApiError = require("../utils/ApiError");

const escapeRegex = (value) => value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");

// Create product and opening stock movement atomically.
const createProduct = async (productData, userId) => {
  const session = await mongoose.startSession();

  try {
    let createdProduct;

    await session.withTransaction(async () => {
      const [product] = await Product.create(
        [
          {
            ...productData,
            currentStock: productData.openingStock,
            createdBy: userId,
            updatedBy: null,
          },
        ],
        { session },
      );

      await StockMovement.create(
        [
          {
            product: product._id,
            type: "Opening",
            quantityIn: product.openingStock,
            quantityOut: 0,
            balanceAfter: product.openingStock,
            reference: "Opening Stock",
            user: userId,
          },
        ],
        { session },
      );

      createdProduct = product;
    });

    return createdProduct;
  } finally {
    await session.endSession();
  }
};

// Get active products with pagination and filters.
const getProducts = async ({ page, limit, name, sku }) => {
  const filter = { isDeleted: false };

  if (name) {
    filter.name = {
      $regex: escapeRegex(name),
      $options: "i",
    };
  }

  if (sku) {
    filter.sku = {
      $regex: escapeRegex(sku),
      $options: "i",
    };
  }

  const skip = (page - 1) * limit;

  const [products, totalProducts] = await Promise.all([
    Product.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    Product.countDocuments(filter),
  ]);

  return {
    products,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(totalProducts / limit),
      totalProducts,
      limit,
      hasNextPage: page * limit < totalProducts,
      hasPrevPage: page > 1,
    },
  };
};

// Get active product by ID.
const getProductById = async (productId) => {
  const product = await Product.findOne({
    _id: productId,
    isDeleted: false,
  }).lean();

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  return product;
};

// Update active product or restore a deleted product.
const updateProduct = async (productId, updateData, userId) => {
  const isRestore = updateData.isDeleted === false;

  const filter = {
    _id: productId,
    isDeleted: isRestore,
  };

  const updateFields = {
    ...updateData,
    updatedBy: userId,
  };

  if (isRestore) {
    updateFields.deletedAt = null;
    updateFields.deletedBy = null;
  }

  const product = await Product.findOneAndUpdate(
    filter,
    { $set: updateFields },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  return product;
};

// Soft-delete product.
const deleteProduct = async (productId, userId) => {
  const product = await Product.findOneAndUpdate(
    {
      _id: productId,
      isDeleted: false,
    },
    {
      $set: {
        isDeleted: true,
        deletedAt: new Date(),
        deletedBy: userId,
        updatedBy: userId,
      },
    },
    {
      new: true,
    },
  );

  if (!product) {
    throw new ApiError(404, "Product not found");
  }

  return product;
};

module.exports = {
  createProduct,
  getProducts,
  getProductById,
  updateProduct,
  deleteProduct,
};
