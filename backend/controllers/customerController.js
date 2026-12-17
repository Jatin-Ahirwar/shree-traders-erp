const customerService = require("../services/customerService");
const asyncHandler = require("../utils/asyncHandler");

// Create customer
const createCustomer = asyncHandler(async (req, res) => {
  const customer = await customerService.createCustomer(req.body);

  return res.status(201).json({
    success: true,
    message: "Customer created successfully",
    data: {
      customer,
    },
  });
});

// Get all customers
const getCustomers = asyncHandler(async (req, res) => {
  const result = await customerService.getCustomers(req.validatedQuery);

  return res.status(200).json({
    success: true,
    message: "Customers fetched successfully",
    data: result,
  });
});

// Get customer by ID
const getCustomerById = asyncHandler(async (req, res) => {
  const customer = await customerService.getCustomerById(req.params.id);

  return res.status(200).json({
    success: true,
    message: "Customer fetched successfully",
    data: {
      customer,
    },
  });
});

// Update customer
const updateCustomer = asyncHandler(async (req, res) => {
  const customer = await customerService.updateCustomer(
    req.params.id,
    req.body,
    req.user.id,
  );

  return res.status(200).json({
    success: true,
    message: "Customer updated successfully",
    data: {
      customer,
    },
  });
});

// Delete customer
const deleteCustomer = asyncHandler(async (req, res) => {
  await customerService.deleteCustomer(req.params.id, req.user.id);

  return res.status(200).json({
    success: true,
    message: "Customer deleted successfully",
  });
});

module.exports = {
  createCustomer,
  getCustomers,
  getCustomerById,
  updateCustomer,
  deleteCustomer,
};
