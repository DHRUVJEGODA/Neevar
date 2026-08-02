const express = require("express");
const router = express.Router();
const asyncHandler = require("express-async-handler");
const Category = require("../models/Category");
const { protect, admin } = require("../middleware/auth");

// GET all categories
router.get("/", asyncHandler(async (req, res) => {
  const categories = await Category.find({ isActive: true }).sort("sortOrder name");
  res.json({ success: true, data: categories });
}));

// GET single category
router.get("/:id", asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) { res.status(404); throw new Error("Category not found"); }
  res.json({ success: true, data: category });
}));

// POST create (admin)
router.post("/", protect, admin, asyncHandler(async (req, res) => {
  const category = await Category.create(req.body);
  res.status(201).json({ success: true, data: category });
}));

// PUT update (admin)
router.put("/:id", protect, admin, asyncHandler(async (req, res) => {
  const category = await Category.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
  if (!category) { res.status(404); throw new Error("Category not found"); }
  res.json({ success: true, data: category });
}));

// DELETE (admin)
router.delete("/:id", protect, admin, asyncHandler(async (req, res) => {
  const category = await Category.findById(req.params.id);
  if (!category) { res.status(404); throw new Error("Category not found"); }
  await category.deleteOne();
  res.json({ success: true, message: "Category deleted" });
}));

module.exports = router;
