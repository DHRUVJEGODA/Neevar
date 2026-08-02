const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const User = require("../models/User");
const Order = require("../models/Order");
const { protect, admin } = require("../middleware/auth");

// GET my profile
router.get("/profile", protect, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  res.json({ success: true, data: user });
}));

// PUT update profile
router.put("/profile", protect, asyncHandler(async (req, res) => {
  const { name, phone } = req.body;
  const user = await User.findByIdAndUpdate(req.user._id, { name, phone }, { new: true, runValidators: true });
  res.json({ success: true, data: user });
}));

// PUT change password
router.put("/change-password", protect, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).select("+password");
  if (!(await user.matchPassword(req.body.currentPassword))) {
    res.status(401); throw new Error("Current password is incorrect");
  }
  user.password = req.body.newPassword;
  await user.save();
  res.json({ success: true, message: "Password updated" });
}));

// POST add address
router.post("/addresses", protect, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  if (req.body.isDefault) user.addresses.forEach((a) => (a.isDefault = false));
  user.addresses.push(req.body);
  await user.save();
  res.status(201).json({ success: true, data: user.addresses });
}));

// DELETE address
router.delete("/addresses/:addressId", protect, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  user.addresses = user.addresses.filter((a) => a._id.toString() !== req.params.addressId);
  await user.save();
  res.json({ success: true, data: user.addresses });
}));

// GET my wishlist
router.get("/wishlist", protect, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id).populate("wishlist");
  res.json({ success: true, data: user.wishlist });
}));

// POST toggle wishlist item
router.post("/wishlist/:productId", protect, asyncHandler(async (req, res) => {
  const user = await User.findById(req.user._id);
  const idx = user.wishlist.indexOf(req.params.productId);
  if (idx > -1) user.wishlist.splice(idx, 1);
  else user.wishlist.push(req.params.productId);
  await user.save();
  res.json({ success: true, data: user.wishlist });
}));

// ── Admin routes ──
router.get("/", protect, admin, asyncHandler(async (req, res) => {
  const users = await User.find().sort("-createdAt");
  res.json({ success: true, count: users.length, data: users });
}));

router.delete("/:id", protect, admin, asyncHandler(async (req, res) => {
  const user = await User.findById(req.params.id);
  if (!user) { res.status(404); throw new Error("User not found"); }
  await user.deleteOne();
  res.json({ success: true, message: "User deleted" });
}));

module.exports = router;
