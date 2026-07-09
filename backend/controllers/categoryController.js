import Category from "../models/Category.js";
import Product from "../models/Product.js";

const slugify = (str) =>
  str
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

// @route GET /api/categories
// @access Public
export const getCategories = async (req, res) => {
  try {
    const categories = await Category.find({}).sort({ name: 1 });
    res.json(categories);
  } catch (error) {
    res.status(500).json({ message: "Failed to fetch categories", error: error.message });
  }
};

// @route POST /api/categories
// @access Private (admin)
export const createCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    if (!name) return res.status(400).json({ message: "Category name is required" });

    const category = await Category.create({ name, slug: slugify(name), description });
    res.status(201).json(category);
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({ message: "A category with this name already exists" });
    }
    res.status(500).json({ message: "Failed to create category", error: error.message });
  }
};

// @route PUT /api/categories/:id
// @access Private (admin)
export const updateCategory = async (req, res) => {
  try {
    const { name, description } = req.body;
    const update = { description };
    if (name) update.name = name, (update.slug = slugify(name));

    const category = await Category.findByIdAndUpdate(req.params.id, update, {
      new: true,
      runValidators: true,
    });
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json(category);
  } catch (error) {
    res.status(500).json({ message: "Failed to update category", error: error.message });
  }
};

// @route DELETE /api/categories/:id
// @desc  Blocks deletion if products still reference this category, to
//        avoid orphaning storefront items.
// @access Private (admin)
export const deleteCategory = async (req, res) => {
  try {
    const inUse = await Product.exists({ category: req.params.id });
    if (inUse) {
      return res.status(400).json({
        message: "Cannot delete a category that still has products. Reassign or remove those products first.",
      });
    }
    const category = await Category.findByIdAndDelete(req.params.id);
    if (!category) return res.status(404).json({ message: "Category not found" });
    res.json({ message: "Category deleted" });
  } catch (error) {
    res.status(500).json({ message: "Failed to delete category", error: error.message });
  }
};
