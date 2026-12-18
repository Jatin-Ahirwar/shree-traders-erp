
const mongoose = require("mongoose");

const productSchema = new mongoose.Schema(
  {
    sku: {
      type: String,
      required: [true, "SKU is required"],
      trim: true,
      uppercase: true,
      maxlength: 50,
    },

    name: {
      type: String,
      required: [true, "Product name is required"],
      trim: true,
      maxlength: 150,
    },

    unit: {
      type: String,
      required: [true, "Product unit is required"],
      enum: ["Pcs", "Kg", "Box"],
    },

    sellingPrice: {
      type: Number,
      required: [true, "Selling price is required"],
      min: [0, "Selling price cannot be negative"],
    },

    gstRate: {
      type: Number,
      required: [true, "GST rate is required"],
      enum: [0, 5, 12, 18, 28],
    },

    openingStock: {
      type: Number,
      required: true,
      min: [0, "Opening stock cannot be negative"],
      default: 0,
    },

    currentStock: {
      type: Number,
      required: true,
      min: [0, "Current stock cannot be negative"],
      default: 0,
    },

    reorderLevel: {
      type: Number,
      required: true,
      min: [0, "Reorder level cannot be negative"],
      default: 0,
    },

    isDeleted: {
      type: Boolean,
      default: false,
    },

    deletedAt: {
      type: Date,
      default: null,
    },

    deletedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },

    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },

    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  }
);

// SKU must remain unique, even after soft deletion.
productSchema.index({ sku: 1 }, { unique: true });

// Common listing and filtering indexes.
productSchema.index({ name: 1 });
productSchema.index({ isDeleted: 1, createdAt: -1 });

module.exports = mongoose.model("Product", productSchema);
