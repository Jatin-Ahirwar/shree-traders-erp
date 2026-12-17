const isProduction = process.env.NODE_ENV === "production";

const cookieOptions = {
  httpOnly: true,
  secure: isProduction,
  sameSite: "lax",
  path: "/",
  maxAge: Number(process.env.JWT_COOKIE_MAX_AGE || 86400000),
};

module.exports = cookieOptions;
