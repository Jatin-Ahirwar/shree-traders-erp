const mongoose = require("mongoose");

const invoiceSchema = new mongoose.Schema(
  {
    invoiceNumber: {
      type: String,
      required: true,
      unique: true,
    },
    order: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Order",
      required: true,
      unique: true,
    },
    invoiceDate: {
      type: Date,
      default: Date.now,
    },
    sellerDetails: {
      name: { type: String, required: true },
      address: { type: String, required: true },
      state: { type: String, required: true },
    },
    buyerDetails: {
      name: { type: String, required: true },
      address: { type: String, required: true },
      state: { type: String, required: true },
      gstin: String,
    },
    items: {
      type: [mongoose.Schema.Types.Mixed],
      required: true,
    },
    subtotal: { type: Number, required: true },
    totalCGST: { type: Number, default: 0 },
    totalSGST: { type: Number, default: 0 },
    totalIGST: { type: Number, default: 0 },
    grandTotal: { type: Number, required: true },
  },
  { timestamps: true },
);

module.exports = mongoose.model("Invoice", invoiceSchema);
