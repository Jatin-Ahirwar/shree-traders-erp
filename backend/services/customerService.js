const Customer = require("../models/Customer");
const Order = require("../models/Order");
const ApiError = require("../utils/ApiError");

const escapeRegex = (value) => {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
};

// Create customer
const createCustomer = async (customerData) => {
  const customer = await Customer.create(customerData);

  return customer;
};

// Get all customers with search and pagination
const getCustomers = async ({ page, limit, name, phone }) => {
  const filter = {
    isDeleted: false,
  };

  if (name) {
    filter.name = {
      $regex: escapeRegex(name),
      $options: "i",
    };
  }

  if (phone) {
    filter.phone = {
      $regex: escapeRegex(phone),
      $options: "i",
    };
  }

  const skip = (page - 1) * limit;

  const [customers, totalCustomers] = await Promise.all([
    Customer.find(filter)
      .sort({ createdAt: -1, _id: -1 })
      .skip(skip)
      .limit(limit)
      .lean(),

    Customer.countDocuments(filter),
  ]);

  return {
    customers,
    pagination: {
      currentPage: page,
      totalPages: Math.ceil(totalCustomers / limit),
      totalCustomers,
      limit,
      hasNextPage: page * limit < totalCustomers,
      hasPrevPage: page > 1,
    },
  };
};

// Get customer by ID
const getCustomerById = async (customerId) => {
  const customer = await Customer.findById(customerId).lean();

  if (!customer) {
    throw new ApiError(404, "Customer not found");
  }

  return customer;
};

// Update customer
const updateCustomer = async (customerId, updateData, userId) => {
  const customer = await Customer.findByIdAndUpdate(
    customerId,
    {
      $set: {
        ...updateData,
        updatedBy: userId,
        ...(updateData.isDeleted === false && {
          deletedAt: null,
          deletedBy: null,
        }),
        ...(updateData.isDeleted === true && {
          deletedAt: new Date(),
          deletedBy: userId,
        }),
      },
    },
    {
      new: true,
      runValidators: true,
    },
  );

  if (!customer) {
    throw new ApiError(404, "Customer not found");
  }

  return customer;
};

// Delete customer
const deleteCustomer = async (customerId, userId) => {
  const customer = await Customer.findOneAndUpdate(
    { _id: customerId, isDeleted: false },
    {
      $set: {
        isDeleted: true,
        deletedAt: new Date(),
        deletedBy: userId,
      },
    },
    { new: true },
  );

  if (!customer) {
    throw new ApiError(404, "Customer not found");
  }

  return customer;
};

module.exports = {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
};
