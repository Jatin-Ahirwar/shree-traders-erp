const jwt = require("jsonwebtoken");

const User = require("../models/User");
const ApiError = require("../utils/ApiError");
const asyncHandler = require("../utils/asyncHandler");

const protect = asyncHandler(async (req, res, next) => {
  const cookieName = process.env.JWT_COOKIE_NAME || "accessToken";

  const token = req.cookies?.[cookieName];

  if (!token) {
    throw new ApiError(401, "Please log in to continue");
  }

  let decoded;

  try {
    decoded = jwt.verify(token, process.env.JWT_SECRET, {
      algorithms: ["HS256"],
    });
  } catch (error) {
    throw new ApiError(
      401,
      "Your session is invalid or has expired. Please log in again.",
    );
  }

  if (!decoded.sub) {
    throw new ApiError(401, "Invalid authentication session");
  }

  const user = await User.findById(decoded.sub).select(
    "_id name email role isActive",
  );

  if (!user || !user.isActive) {
    throw new ApiError(401, "Please log in to continue");
  }

  req.user = {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
  };

  next();
});

module.exports = {
  protect,
};
