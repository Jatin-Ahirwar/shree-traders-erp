const { z } = require("zod");

const loginSchema = z
  .object({
    email: z
      .string()
      .trim()
      .min(1, "Email is required")
      .email("Please provide a valid email")
      .max(254, "Email is too long")
      .transform((value) => value.toLowerCase()),

    password: z
      .string()
      .min(1, "Password is required")
      .max(128, "Password is too long"),
  })
  .strict();

module.exports = {
  loginSchema,
};
