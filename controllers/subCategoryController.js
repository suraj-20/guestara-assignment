const SubCategory = require("../models/SubCategory");
const Category = require("../models/Category");
const Item = require("../models/Item");
const mongoose = require("mongoose");

exports.createSubCategory = async (req, res) => {
  try {
    const categoryId = req.params.categoryId;
    const { name, image, description, taxApplicability, tax, taxType } =
      req.body;
    if (!name) return res.status(400).json({ error: "Name required" });

    const category = await Category.findById(categoryId);
    if (!category) return res.status(404).json({ error: "Category not found" });

    // Apply defaults if not provided
    const finalTaxApplicability =
      typeof taxApplicability === "boolean"
        ? taxApplicability
        : category.taxApplicability;
    const finalTax = typeof tax === "number" ? tax : category.tax;
    const finalTaxType = taxType || category.taxType;

    const sc = await SubCategory.create({
      name,
      image,
      description,
      category: categoryId,
      taxApplicability: finalTaxApplicability,
      tax: finalTax,
      taxType: finalTaxType,
    });

    res.status(201).json(sc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllSubCategories = async (req, res) => {
  try {
    const list = await SubCategory.find().populate("category", "name");
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSubCategoriesByCategory = async (req, res) => {
  try {
    const categoryId = req.params.categoryId;
    const list = await SubCategory.find({ category: categoryId });
    res.json(list);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getSubCategoryByIdOrName = async (req, res) => {
  try {
    const q = req.params.id;
    let sc = null;
    if (mongoose.Types.ObjectId.isValid(q))
      sc = await SubCategory.findById(q).populate("category");
    if (!sc) sc = await SubCategory.findOne({ name: q }).populate("category");
    if (!sc) return res.status(404).json({ error: "SubCategory not found" });

    // include items under this subcategory
    const items = await Item.find({ subCategory: sc._id });
    res.json({ subCategory: sc, items });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateSubCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;
    const sc = await SubCategory.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
    if (!sc) return res.status(404).json({ error: "SubCategory not found" });
    res.json(sc);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
