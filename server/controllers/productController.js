const asyncHandler = require("express-async-handler");
const Product = require("../models/Product");
const cloudinary = require("../config/cloudinary");

// Build Mongoose query from request query params
class APIFeatures {
  constructor(query, queryStr) {
    this.query = query;
    this.queryStr = queryStr;
  }
  filter() {
    const q = { ...this.queryStr };
    ["page", "limit", "sort", "fields", "keyword"].forEach((f) => delete q[f]);
    let qStr = JSON.stringify(q).replace(/\b(gt|gte|lt|lte)\b/g, (m) => `$${m}`);
    this.query = this.query.find(JSON.parse(qStr));
    return this;
  }
  search() {
    if (this.queryStr.keyword) {
      this.query = this.query.find({
        name: { $regex: this.queryStr.keyword, $options: "i" },
      });
    }
    return this;
  }
  sort() {
    this.query = this.query.sort(
      this.queryStr.sort ? this.queryStr.sort.split(",").join(" ") : "-createdAt"
    );
    return this;
  }
  paginate(defaultLimit = 12) {
    const page = parseInt(this.queryStr.page) || 1;
    const limit = parseInt(this.queryStr.limit) || defaultLimit;
    this.query = this.query.skip((page - 1) * limit).limit(limit);
    this.page = page;
    this.limit = limit;
    return this;
  }
}

// @desc  Get all products
// @route GET /api/v1/products
// @access Public
const getProducts = asyncHandler(async (req, res) => {
  const total = await Product.countDocuments({ isActive: true });
  const features = new APIFeatures(
    Product.find({ isActive: true }).populate("category", "name slug"),
    req.query
  )
    .search()
    .filter()
    .sort()
    .paginate();
  const products = await features.query;
  res.status(200).json({
    success: true,
    count: products.length,
    total,
    page: features.page,
    pages: Math.ceil(total / features.limit),
    data: products,
  });
});

// @desc  Get single product
// @route GET /api/v1/products/:id
// @access Public
const getProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id)
    .populate("category", "name slug")
    .populate("reviews.user", "name avatar");
  if (!product || !product.isActive) {
    res.status(404);
    throw new Error("Product not found");
  }
  res.status(200).json({ success: true, data: product });
});

// @desc  Create product
// @route POST /api/v1/products
// @access Admin
const createProduct = asyncHandler(async (req, res) => {
  const images = [];
  if (req.files?.length) {
    for (const file of req.files) {
      const result = await cloudinary.uploader.upload(file.path, { folder: "neevar/products" });
      images.push({ url: result.secure_url, public_id: result.public_id });
    }
  }
  const product = await Product.create({ ...req.body, images });
  res.status(201).json({ success: true, data: product });
});

// @desc  Update product
// @route PUT /api/v1/products/:id
// @access Admin
const updateProduct = asyncHandler(async (req, res) => {
  let product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  product = await Product.findByIdAndUpdate(req.params.id, req.body, {
    new: true,
    runValidators: true,
  });
  res.status(200).json({ success: true, data: product });
});

// @desc  Delete product
// @route DELETE /api/v1/products/:id
// @access Admin
const deleteProduct = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  // Delete images from Cloudinary
  for (const img of product.images) {
    if (img.public_id) await cloudinary.uploader.destroy(img.public_id);
  }
  await product.deleteOne();
  res.status(200).json({ success: true, message: "Product deleted" });
});

// @desc  Add product review
// @route POST /api/v1/products/:id/reviews
// @access Private
const addReview = asyncHandler(async (req, res) => {
  const product = await Product.findById(req.params.id);
  if (!product) {
    res.status(404);
    throw new Error("Product not found");
  }
  const alreadyReviewed = product.reviews.find(
    (r) => r.user.toString() === req.user._id.toString()
  );
  if (alreadyReviewed) {
    res.status(400);
    throw new Error("Product already reviewed");
  }
  product.reviews.push({
    user: req.user._id,
    name: req.user.name,
    rating: Number(req.body.rating),
    comment: req.body.comment,
  });
  product.updateRating();
  await product.save();
  res.status(201).json({ success: true, data: product.reviews });
});

module.exports = { getProducts, getProduct, createProduct, updateProduct, deleteProduct, addReview };
