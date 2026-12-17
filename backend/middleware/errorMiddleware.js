const ApiError = require("../utils/ApiError");

const errorMiddleware = (err, req, res, next) => {
  let statusCode = err.statusCode || err.status || 500;
  let message = err.message || "Something went wrong";
  let errors = err.errors || [];

  // Handle known database errors
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0];

    const messages = {
      gstin:
        "A customer with this GSTIN already exists. Please use a different GSTIN.",
      phone: "This phone number is already registered with another customer.",
      email: "This email address is already registered with another customer.",
    };

    statusCode = 409;
    message =
      messages[field] ||
      "This customer already exists. Please check the details and try again.";

    errors = [];
  }

  if (err.name === "ValidationError") {
    statusCode = 400;
    message = "Please check the provided information";

    errors = Object.values(err.errors).map((item) => ({
      field: item.path,
      message: item.message,
    }));
  }

  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    statusCode = 400;
    message = "Invalid request format";
  }

  // Never expose unexpected internal errors
  if (!(err instanceof ApiError) && statusCode >= 500) {
    statusCode = 500;
    message = "Something went wrong. Please try again later.";
    errors = [];
  }

  // Log complete error details on the server
  console.error({
    timestamp: new Date().toISOString(),
    method: req.method,
    url: req.originalUrl,
    statusCode,
    message: err.message,
    stack: err.stack,
  });

  // Send safe response to client
  return res.status(statusCode).json({
    success: false,
    message,
    errors,
  });
};

module.exports = errorMiddleware;
