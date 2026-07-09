import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";
import Product from "../models/Product.js";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// @route GET /api/products
// @desc  List products with search, category filter, price sort, pagination.
//        Only returns isActive products - this is the public storefront feed.
// @access Public
export const getProducts = async (req, res) => {
  try {
    const {
      search,
      category,
      gender,
      minPrice,
      maxPrice,
      sort, // "price_asc" | "price_desc" | "newest" | "rating"
      page = 1,
      limit = 12,
    } = req.query;

    const query = { isActive: true };

    if (search) {
      query.$text = { $search: search };
    }
    if (category) query.category = category;
    if (gender) query.gender = gender;
    if (minPrice || maxPrice) {
      query.price = {};
      if (minPrice) query.price.$gte = Number(minPrice);
      if (maxPrice) query.price.$lte = Number(maxPrice);
    }

    let sortOption = { createdAt: -1 };
    if (sort === "price_asc") sortOption = { price: 1 };
    if (sort === "price_desc") sortOption = { price: -1 };
    if (sort === "rating") sortOption = { ratingAverage: -1 };

    const pageNum = Math.max(1, Number(page));
    const limitNum = Math.min(50, Number(limit));

    const [products, total] = await Promise.all([
      Product.find(query)
        .populate("category", "name slug")
        .sort(sortOption)
        .skip((pageNum - 1) * limitNum)
        .limit(limitNum),
      Product.countDocuments(query),
    ]);

    res.json({
      products,
      page: pageNum,
      totalPages: Math.ceil(total / limitNum),
      totalResults: total,
    });
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products", error: error.message });
  }
};

// @route GET /api/products/:id
// @access Public
export const getProductById = async (req, res) => {
  try {
    const product = await Product.findOne({ _id: req.params.id, isActive: true }).populate(
      "category",
      "name slug"
    );
    if (!product) return res.status(404).json({ message: "Product not found" });
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch product", error: error.message });
  }
};

// @route GET /api/products/featured
// @access Public
export const getFeaturedProducts = async (req, res) => {
  try {
    const products = await Product.find({ isActive: true, isFeatured: true })
      .populate("category", "name slug")
      .limit(8);
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch featured products", error: error.message });
  }
};

// ---------- ADMIN-ONLY BELOW ----------

// @route GET /api/products/admin/all
// @desc  List every product (active + inactive) for the admin dashboard
// @access Private (admin)
export const getAllProductsAdmin = async (req, res) => {
  try {
    const products = await Product.find({}).populate("category", "name slug").sort({ createdAt: -1 });
    res.json(products);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch products", error: error.message });
  }
};

// @route POST /api/products
// @access Private (admin)
export const createProduct = async (req, res) => {
  try {
    const {
      name,
      description,
      frameType,
      material,
      gender,
      price,
      discountPercent,
      category,
      stock,
      sku,
      isFeatured,
    } = req.body;

    if (!name || !description || !price || !category) {
      return res.status(400).json({ message: "Name, description, price and category are required" });
    }

    const images = (req.files || []).map((f) => `/uploads/products/${f.filename}`);

    const product = await Product.create({
      name,
      description,
      frameType,
      material,
      gender,
      price,
      discountPercent: discountPercent || 0,
      category,
      stock: stock || 0,
      sku,
      isFeatured: isFeatured === "true" || isFeatured === true,
      images,
    });

    res.status(201).json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to create product", error: error.message });
  }
};

// @route PUT /api/products/:id
// @access Private (admin)
export const updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    const fields = [
      "name",
      "description",
      "frameType",
      "material",
      "gender",
      "price",
      "discountPercent",
      "category",
      "stock",
      "sku",
      "isActive",
    ];
    fields.forEach((field) => {
      if (req.body[field] !== undefined) product[field] = req.body[field];
    });
    if (req.body.isFeatured !== undefined) {
      product.isFeatured = req.body.isFeatured === "true" || req.body.isFeatured === true;
    }

    // Newly uploaded images are appended; admin can remove old ones via
    // the `removeImages` field (comma separated relative paths).
    if (req.files && req.files.length > 0) {
      const newImages = req.files.map((f) => `/uploads/products/${f.filename}`);
      product.images.push(...newImages);
    }
    if (req.body.removeImages) {
      const toRemove = req.body.removeImages.split(",");
      toRemove.forEach((imgPath) => {
        const filePath = path.join(__dirname, "..", imgPath.replace(/^\//, ""));
        fs.unlink(filePath, () => {}); // best-effort delete from disk
      });
      product.images = product.images.filter((img) => !toRemove.includes(img));
    }

    await product.save();
    res.json(product);
  } catch (error) {
    res.status(500).json({ message: "Failed to update product", error: error.message });
  }
};

// @route DELETE /api/products/:id
// @desc  Soft-deletes by default (isActive=false) so historical orders/
//        reviews remain valid; hard delete via ?hard=true removes it and
//        its image files entirely.
// @access Private (admin)
export const deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: "Product not found" });

    if (req.query.hard === "true") {
      product.images.forEach((imgPath) => {
        const filePath = path.join(__dirname, "..", imgPath.replace(/^\//, ""));
        fs.unlink(filePath, () => {});
      });
      await product.deleteOne();
      return res.json({ message: "Product permanently deleted" });
    }

    product.isActive = false;
    await product.save();
    res.json({ message: "Product removed from storefront" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete product", error: error.message });
  }
};
