
const ApiError = require("../utils/ApiError");

const validate = (schema, property = "body") => {
  return (req, res, next) => {
    const result = schema.safeParse(req[property]);

    if (!result.success) {
      const errors = result.error.issues.map((issue) => ({
        field: issue.path.join("."),
        message: issue.message,
      }));

      return next(
        new ApiError(400, "Validation failed", errors)
      );
    }

    if (property === "query") {
      req.validatedQuery = result.data;
    } else {
      req[property] = result.data;
    }

    next();
  };
};

module.exports = validate;
