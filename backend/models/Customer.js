const mongoose = require("mongoose");

const customerSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    phone: {
      type: String,
      required: true,
      trim: true,
    },
    email: {
      type: String,
      lowercase: true,
      trim: true,
    },
    billingAddress: {
      type: String,
      required: true,
      trim: true,
    },
    state: {
      type: String,
      required: true,
      trim: true,
    },
    gstin: {
      type: String,
      uppercase: true,
      trim: true,
      validate: {
        validator: (value) => !value || /^[0-9]{2}[A-Z0-9]{13}$/.test(value),
        message: "Invalid GSTIN format",
      },
    },
  },
  { timestamps: true },
);

customerSchema.index({ name: 1 });
customerSchema.index({ phone: 1 });

module.exports = mongoose.model("Customer", customerSchema);
