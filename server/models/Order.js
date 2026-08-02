const mongoose = require("mongoose");

const OrderItemSchema = new mongoose.Schema({
  product: { type: mongoose.Schema.Types.ObjectId, ref: "Product", required: true },
  name: { type: String, required: true },
  image: String,
  price: { type: Number, required: true },
  quantity: { type: Number, required: true, min: 1 },
});

const AddressSchema = new mongoose.Schema({
  fullName: String,
  phone: String,
  line1: String,
  line2: String,
  city: String,
  state: String,
  pincode: String,
});

const OrderSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    orderItems: [OrderItemSchema],
    shippingAddress: AddressSchema,
    paymentMethod: { type: String, default: "Razorpay" },
    paymentResult: {
      id: String,
      status: String,
      update_time: String,
      email_address: String,
    },
    coupon: { type: mongoose.Schema.Types.ObjectId, ref: "Coupon" },
    couponDiscount: { type: Number, default: 0 },
    itemsPrice: { type: Number, default: 0 },
    shippingPrice: { type: Number, default: 0 },
    taxPrice: { type: Number, default: 0 },
    totalPrice: { type: Number, default: 0 },
    orderStatus: {
      type: String,
      enum: ["Pending", "Confirmed", "Processing", "Shipped", "Delivered", "Cancelled", "Refunded"],
      default: "Pending",
    },
    trackingNumber: String,
    isPaid: { type: Boolean, default: false },
    paidAt: Date,
    isDelivered: { type: Boolean, default: false },
    deliveredAt: Date,
    notes: String,
  },
  { timestamps: true }
);

// Generate order ID prefix (e.g. NVR-20260801-0001)
OrderSchema.virtual("orderId").get(function () {
  const date = this.createdAt
    ? this.createdAt.toISOString().slice(0, 10).replace(/-/g, "")
    : "00000000";
  return `NVR-${date}-${String(this._id).slice(-5).toUpperCase()}`;
});

module.exports = mongoose.model("Order", OrderSchema);
