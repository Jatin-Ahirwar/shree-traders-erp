const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, "Customer name is required"],
      trim: true,
      maxlength: 100,
    },
    phone: {
      type: String,
      required: [true, "Phone number is required"],
      trim: true,
      minlength: 7,
      maxlength: 15,
    },
    email: {
      type: String,
      trim: true,
      lowercase: true,
      maxlength: 254,
      default: undefined,
    },
    billingAddress: {
      type: String,
      required: [true, "Billing address is required"],
      trim: true,
      maxlength: 300,
    },
    state: {
      type: String,
      required: [true, "State is required"],
      trim: true,
      maxlength: 100,
    },
    gstin: {
      type: String,
      trim: true,
      uppercase: true,
      maxlength: 15,
      default: undefined,
      validate: {
        validator: (value) => !value || /^[0-9]{2}[A-Z0-9]{13}$/.test(value),
        message: "Invalid GSTIN format",
      },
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
    updatedBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      default: null,
    },
  },
  {
    timestamps: true,
  },
);

// Search indexes
customerSchema.index({ name: 1 });
customerSchema.index({ phone: 1 });

// GSTIN must be unique when provided.
customerSchema.index(
  { gstin: 1 },
  {
    unique: true,
    partialFilterExpression: {
      gstin: { $type: "string" },
    },
  },
);

module.exports = mongoose.model("Customer", customerSchema);
