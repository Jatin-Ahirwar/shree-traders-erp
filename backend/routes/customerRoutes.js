const express = require("express");

const customerController = require("../controllers/customerController");

const { protect } = require("../middleware/authMiddleware");
const authorizeRoles = require("../middleware/roleMiddleware");
const validate = require("../middleware/validateMiddleware");

const {
  createCustomerSchema,
  updateCustomerSchema,
  customerIdSchema,
  customerQuerySchema,
} = require("../validators/customerValidator");

const router = express.Router();

// All customer routes require authentication.
router.use(protect);

// Create customer
router.post(
  "/",
  validate(createCustomerSchema),
  customerController.createCustomer,
);

// Get all customers
router.get(
  "/",
  validate(customerQuerySchema, "query"),
  customerController.getCustomers,
);

// Get customer by ID
router.get(
  "/:id",
  validate(customerIdSchema, "params"),
  customerController.getCustomerById,
);

// Update customer
router.put(
  "/:id",
  validate(customerIdSchema, "params"),
  validate(updateCustomerSchema),
  customerController.updateCustomer,
);

// Delete customer - Admin only
router.delete(
  "/:id",
  authorizeRoles("Admin"),
  validate(customerIdSchema, "params"),
  customerController.deleteCustomer,
);

module.exports = router;
