const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const Coupon = require("../models/Coupon");
const { protect, admin } = require("../middleware/auth");

// POST validate a coupon code
router.post("/validate", protect, asyncHandler(async (req, res) => {
  const { code, orderTotal } = req.body;
  const coupon = await Coupon.findOne({ code: code.toUpperCase() });
  if (!coupon || !coupon.isValid()) {
    res.status(400); throw new Error("Invalid or expired coupon");
  }
  const alreadyUsed = coupon.usedBy.includes(req.user._id);
  if (alreadyUsed) {
    res.status(400); throw new Error("You have already used this coupon");
  }
  const discount = coupon.calculateDiscount(Number(orderTotal));
  res.json({
    success: true,
    discount,
    discountType: coupon.discountType,
    discountValue: coupon.discountValue,
    description: coupon.description,
  });
}));

// Admin CRUD
router.route("/")
  .get(protect, admin, asyncHandler(async (req, res) => {
    const coupons = await Coupon.find().sort("-createdAt");
    res.json({ success: true, data: coupons });
  }))
  .post(protect, admin, asyncHandler(async (req, res) => {
    const coupon = await Coupon.create(req.body);
    res.status(201).json({ success: true, data: coupon });
  }));

router.route("/:id")
  .put(protect, admin, asyncHandler(async (req, res) => {
    const coupon = await Coupon.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.json({ success: true, data: coupon });
  }))
  .delete(protect, admin, asyncHandler(async (req, res) => {
    await Coupon.findByIdAndDelete(req.params.id);
    res.json({ success: true, message: "Coupon deleted" });
  }));

module.exports = router;
