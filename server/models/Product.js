const mongoose = require("mongoose");

const ReviewSchema = new mongoose.Schema(
  {
    user: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    name: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 },
    comment: { type: String, required: true },
  },
  { timestamps: true }
);

const VariantSchema = new mongoose.Schema({
  name: String,        // e.g. "Size", "Color"
  options: [String],   // e.g. ["Small","Medium","Large"]
});

const ProductSchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, "Product name is required"], trim: true },
    slug: { type: String, unique: true, lowercase: true },
    description: { type: String, required: [true, "Description is required"] },
    shortDescription: String,
    eyebrow: String,      // badge text like "Best Seller"
    price: { type: Number, required: [true, "Price is required"], min: 0 },
    comparePrice: Number, // original/old price
    images: [
      {
        url: { type: String, required: true },
        public_id: String,  // Cloudinary public_id for deletion
      },
    ],
    category: { type: mongoose.Schema.Types.ObjectId, ref: "Category", required: true },
    tags: [String],
    sku: { type: String, unique: true, sparse: true },
    stock: { type: Number, default: 0, min: 0 },
    variants: [VariantSchema],
    specifications: [{ key: String, value: String }],
    reviews: [ReviewSchema],
    rating: { type: Number, default: 0 },
    numReviews: { type: Number, default: 0 },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true }
);

// Auto-generate slug from name
ProductSchema.pre("save", function (next) {
  if (this.isModified("name")) {
    this.slug = this.name.toLowerCase().replace(/[^a-z0-9]+/g, "-");
  }
  next();
});

// Update rating average when reviews change
ProductSchema.methods.updateRating = function () {
  if (this.reviews.length === 0) {
    this.rating = 0;
    this.numReviews = 0;
  } else {
    this.numReviews = this.reviews.length;
    this.rating =
      this.reviews.reduce((sum, r) => sum + r.rating, 0) / this.reviews.length;
  }
};

module.exports = mongoose.model("Product", ProductSchema);
