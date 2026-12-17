const { z } = require("zod");

const customerSchema = z
  .object({
    name: z
      .string()
      .trim()
      .min(2, "Customer name must be at least 2 characters")
      .max(100, "Customer name cannot exceed 100 characters"),

    phone: z
      .string()
      .trim()
      .regex(/^\+?[0-9]{7,15}$/, "Please provide a valid phone number"),

    email: z
      .union([
        z.string().trim().email("Please provide a valid email").max(254),
        z.literal(""),
      ])
      .optional()
      .transform((value) => (value ? value.toLowerCase() : undefined)),

    billingAddress: z
      .string()
      .trim()
      .min(5, "Billing address must be at least 5 characters")
      .max(300, "Billing address cannot exceed 300 characters"),

    state: z
      .string()
      .trim()
      .min(2, "State is required")
      .max(100, "State cannot exceed 100 characters"),
    isDeleted: z.boolean().optional(),
    gstin: z
      .union([
        z
          .string()
          .trim()
          .toUpperCase()
          .regex(
            /^[0-9]{2}[A-Z0-9]{13}$/,
            "Please provide a valid 15-character GSTIN",
          ),
        z.literal(""),
      ])
      .optional()
      .transform((value) => value || undefined),
  })
  .strict();

const createCustomerSchema = customerSchema;

// PUT requires the complete customer representation.
const updateCustomerSchema = customerSchema;

const customerIdSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid customer ID"),
});

const customerQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    name: z.string().trim().max(100).optional(),
    phone: z.string().trim().max(15).optional(),
  })
  .strict();

module.exports = {
  createCustomerSchema,
  updateCustomerSchema,
  customerIdSchema,
  customerQuerySchema,
};
