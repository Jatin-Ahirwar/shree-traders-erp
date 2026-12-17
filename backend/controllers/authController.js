const authService = require("../services/authService");
const cookieOptions = require("../config/cookieOptions");

const login = async (req, res) => {
  const { accessToken, user } = await authService.loginUser(req.body);

  res.cookie(
    process.env.JWT_COOKIE_NAME || "accessToken",
    accessToken,
    cookieOptions,
  );

  return res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      user,
    },
  });
};

const getMe = async (req, res) => {
  const user = await authService.getCurrentUser(req.user.id);

  return res.status(200).json({
    success: true,
    message: "User details fetched successfully",
    data: {
      user,
    },
  });
};

const logout = (req, res) => {
  const cookieName = process.env.JWT_COOKIE_NAME || "accessToken";

  const { maxAge, ...clearOptions } = cookieOptions;

  res.clearCookie(cookieName, clearOptions);

  return res.status(200).json({
    success: true,
    message: "Logged out successfully",
  });
};

module.exports = {
  login,
  getMe,
  logout,
};
