const asyncHandler = require("express-async-handler");
const Order = require("../models/Order");
const Product = require("../models/Product");
const Coupon = require("../models/Coupon");

// @desc  Create new order
// @route POST /api/v1/orders
// @access Private
const createOrder = asyncHandler(async (req, res) => {
  const { orderItems, shippingAddress, paymentMethod, couponCode } = req.body;

  if (!orderItems?.length) {
    res.status(400);
    throw new Error("No order items");
  }

  // Calculate prices
  let itemsPrice = 0;
  for (const item of orderItems) {
    const product = await Product.findById(item.product);
    if (!product) {
      res.status(404);
      throw new Error(`Product ${item.product} not found`);
    }
    if (product.stock < item.quantity) {
      res.status(400);
      throw new Error(`Insufficient stock for ${product.name}`);
    }
    itemsPrice += product.price * item.quantity;
    // Decrease stock
    product.stock -= item.quantity;
    await product.save();
  }

  const shippingPrice = itemsPrice >= 799 ? 0 : 60;
  const taxPrice = Math.round(itemsPrice * 0.05); // 5% GST
  let couponDiscount = 0;
  let couponRef = null;

  if (couponCode) {
    const coupon = await Coupon.findOne({ code: couponCode.toUpperCase() });
    if (coupon?.isValid()) {
      couponDiscount = coupon.calculateDiscount(itemsPrice);
      couponRef = coupon._id;
      coupon.usageCount += 1;
      coupon.usedBy.push(req.user._id);
      await coupon.save();
    }
  }

  const totalPrice = itemsPrice + shippingPrice + taxPrice - couponDiscount;

  const order = await Order.create({
    user: req.user._id,
    orderItems,
    shippingAddress,
    paymentMethod,
    coupon: couponRef,
    couponDiscount,
    itemsPrice,
    shippingPrice,
    taxPrice,
    totalPrice,
  });

  res.status(201).json({ success: true, data: order });
});

// @desc  Get logged in user orders
// @route GET /api/v1/orders/myorders
// @access Private
const getMyOrders = asyncHandler(async (req, res) => {
  const orders = await Order.find({ user: req.user._id }).sort("-createdAt");
  res.status(200).json({ success: true, count: orders.length, data: orders });
});

// @desc  Get single order
// @route GET /api/v1/orders/:id
// @access Private
const getOrder = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id)
    .populate("user", "name email")
    .populate("orderItems.product", "name images");
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }
  // Users can only view their own orders
  if (order.user._id.toString() !== req.user._id.toString() && req.user.role !== "admin") {
    res.status(403);
    throw new Error("Not authorised");
  }
  res.status(200).json({ success: true, data: order });
});

// @desc  Update order to paid
// @route PUT /api/v1/orders/:id/pay
// @access Private
const updateOrderToPaid = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }
  order.isPaid = true;
  order.paidAt = Date.now();
  order.orderStatus = "Confirmed";
  order.paymentResult = {
    id: req.body.id,
    status: req.body.status,
    update_time: req.body.update_time,
    email_address: req.body.email_address,
  };
  const updatedOrder = await order.save();
  res.status(200).json({ success: true, data: updatedOrder });
});

// @desc  Get all orders (admin)
// @route GET /api/v1/orders
// @access Admin
const getOrders = asyncHandler(async (req, res) => {
  const page = parseInt(req.query.page) || 1;
  const limit = parseInt(req.query.limit) || 20;
  const total = await Order.countDocuments();
  const orders = await Order.find()
    .populate("user", "name email")
    .sort("-createdAt")
    .skip((page - 1) * limit)
    .limit(limit);
  res.status(200).json({ success: true, total, count: orders.length, page, data: orders });
});

// @desc  Update order status (admin)
// @route PUT /api/v1/orders/:id/status
// @access Admin
const updateOrderStatus = asyncHandler(async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) {
    res.status(404);
    throw new Error("Order not found");
  }
  order.orderStatus = req.body.orderStatus;
  if (req.body.trackingNumber) order.trackingNumber = req.body.trackingNumber;
  if (req.body.orderStatus === "Delivered") {
    order.isDelivered = true;
    order.deliveredAt = Date.now();
  }
  const updated = await order.save();
  res.status(200).json({ success: true, data: updated });
});

module.exports = { createOrder, getMyOrders, getOrder, updateOrderToPaid, getOrders, updateOrderStatus };
