const { z } = require("zod");

const productFields = {
  sku: z
    .string()
    .trim()
    .min(2, "SKU must be at least 2 characters")
    .max(50, "SKU cannot exceed 50 characters")
    .transform((value) => value.toUpperCase()),

  name: z
    .string()
    .trim()
    .min(2, "Product name must be at least 2 characters")
    .max(150, "Product name cannot exceed 150 characters"),

  unit: z.enum(["Pcs", "Kg", "Box"]),

  sellingPrice: z.number().finite().min(0, "Selling price cannot be negative"),

  gstRate: z.union([
    z.literal(0),
    z.literal(5),
    z.literal(12),
    z.literal(18),
    z.literal(28),
  ]),

  openingStock: z.number().finite().min(0, "Opening stock cannot be negative"),

  reorderLevel: z.number().finite().min(0, "Reorder level cannot be negative"),
};

const createProductSchema = z.object(productFields).strict();

const updateProductSchema = z
  .object({
    sku: productFields.sku.optional(),
    name: productFields.name.optional(),
    unit: productFields.unit.optional(),
    sellingPrice: productFields.sellingPrice.optional(),
    gstRate: productFields.gstRate.optional(),
    reorderLevel: productFields.reorderLevel.optional(),

    // Only restoration is allowed through PUT.
    isDeleted: z.literal(false).optional(),
  })
  .strict()
  .refine(
    (data) => Object.keys(data).length > 0,
    "At least one field is required for update",
  );

const productIdSchema = z.object({
  id: z.string().regex(/^[0-9a-fA-F]{24}$/, "Invalid product ID"),
});

const productQuerySchema = z
  .object({
    page: z.coerce.number().int().min(1).default(1),
    limit: z.coerce.number().int().min(1).max(100).default(10),
    name: z.string().trim().max(150).optional(),
    sku: z.string().trim().max(50).optional(),
  })
  .strict();

module.exports = {
  createProductSchema,
  updateProductSchema,
  productIdSchema,
  productQuerySchema,
};
