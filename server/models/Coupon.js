const mongoose = require("mongoose");

const CouponSchema = new mongoose.Schema(
  {
    code: { type: String, required: true, unique: true, uppercase: true, trim: true },
    description: String,
    discountType: { type: String, enum: ["percentage", "fixed"], default: "percentage" },
    discountValue: { type: Number, required: true, min: 0 },
    minOrderValue: { type: Number, default: 0 },
    maxDiscount: Number,           // cap for percentage coupons
    usageLimit: { type: Number, default: null },  // null = unlimited
    usageCount: { type: Number, default: 0 },
    userLimit: { type: Number, default: 1 },      // per-user usage limit
    usedBy: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
    validFrom: { type: Date, default: Date.now },
    validUntil: { type: Date, required: true },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Check if coupon is currently valid
CouponSchema.methods.isValid = function () {
  const now = new Date();
  return (
    this.isActive &&
    now >= this.validFrom &&
    now <= this.validUntil &&
    (this.usageLimit === null || this.usageCount < this.usageLimit)
  );
};

// Calculate discount for a given order total
CouponSchema.methods.calculateDiscount = function (orderTotal) {
  if (!this.isValid() || orderTotal < this.minOrderValue) return 0;
  let discount =
    this.discountType === "percentage"
      ? (orderTotal * this.discountValue) / 100
      : this.discountValue;
  if (this.maxDiscount) discount = Math.min(discount, this.maxDiscount);
  return Math.round(discount);
};

module.exports = mongoose.model("Coupon", CouponSchema);
