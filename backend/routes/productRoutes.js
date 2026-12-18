const express = require("express");

const productController = require("../controllers/productController");
const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const validate = require("../middleware/validateMiddleware");
const ApiError = require("../utils/ApiError");

const {
  createProductSchema,
  updateProductSchema,
  productIdSchema,
  productQuerySchema,
} = require("../validators/productValidator");

const router = express.Router();

router.use(protect);

// Create product.
router.post(
  "/",
  validate(createProductSchema),
  productController.createProduct,
);

// List products.
router.get(
  "/",
  validate(productQuerySchema, "query"),
  productController.getProducts,
);

// Get product by ID.
router.get(
  "/:id",
  validate(productIdSchema, "params"),
  productController.getProductById,
);

// Update product or restore deleted product.
router.put(
  "/:id",
  validate(productIdSchema, "params"),
  (req, res, next) => {
    if (
      Object.prototype.hasOwnProperty.call(req.body, "isDeleted") &&
      req.user.role !== "Admin"
    ) {
      return next(new ApiError(403, "Only Admin can restore deleted products"));
    }

    next();
  },
  validate(updateProductSchema),
  productController.updateProduct,
);

// Soft-delete product.
router.delete(
  "/:id",
  validate(productIdSchema, "params"),
  authorizeRoles("Admin"),
  productController.deleteProduct,
);

module.exports = router;
