import mongoose from "mongoose";

const productSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true },
    description: { type: String, required: true },
    // Frame details, useful for an optical shop specifically
    frameType: {
      type: String,
      enum: ["Full Rim", "Half Rim", "Rimless"],
      default: "Full Rim",
    },
    material: { type: String, default: "" }, // e.g. Acetate, Titanium, Metal
    gender: {
      type: String,
      enum: ["Men", "Women", "Unisex", "Kids"],
      default: "Unisex",
    },
    price: { type: Number, required: true, min: 0 },
    // Percentage discount, optional. 0 means no discount.
    discountPercent: { type: Number, default: 0, min: 0, max: 90 },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    // Images are uploaded exclusively by the admin - never accepted from
    // storefront visitors. Stores relative paths served by /uploads.
    images: [{ type: String }],
    stock: { type: Number, required: true, default: 0, min: 0 },
    sku: { type: String, unique: true, sparse: true },
    isFeatured: { type: Boolean, default: false },
    isActive: { type: Boolean, default: true }, // soft-delete / hide from storefront
    ratingAverage: { type: Number, default: 0 },
    ratingCount: { type: Number, default: 0 },
  },
  { timestamps: true }
);

// Virtual: final price after discount, computed on the fly (never stored,
// so it's always consistent with price + discountPercent).
productSchema.virtual("finalPrice").get(function () {
  if (!this.discountPercent) return this.price;
  return Math.round(this.price * (1 - this.discountPercent / 100) * 100) / 100;
});

productSchema.virtual("inStock").get(function () {
  return this.stock > 0;
});

productSchema.set("toJSON", { virtuals: true });
productSchema.set("toObject", { virtuals: true });

// Text index to support the search bar (name + description).
productSchema.index({ name: "text", description: "text" });

export default mongoose.model("Product", productSchema);
