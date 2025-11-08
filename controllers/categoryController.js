const Category = require("../models/Category");
const SubCategory = require("../models/SubCategory");
const Item = require("../models/Item");
const mongoose = require("mongoose");

exports.createCategory = async (req, res) => {
  try {
    const {
      name,
      image,
      description,
      taxApplicability = false,
      tax = 0,
      taxType = "none",
    } = req.body;
    if (!name) return res.status(400).json({ error: "Name required" });
    const cat = await Category.create({
      name,
      image,
      description,
      taxApplicability,
      tax,
      taxType,
    });
    return res.status(201).json(cat);
  } catch (err) {
    if (err.code === 11000)
      return res.status(409).json({ error: "Category already exists" });
    return res.status(500).json({ error: err.message });
  }
};

exports.getAllCategories = async (req, res) => {
  try {
    const categories = await Category.find().sort({ name: 1 });
    res.json(categories);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getCategoryByIdOrName = async (req, res) => {
  try {
    const q = req.params.id;
    let cat = null;
    if (mongoose.Types.ObjectId.isValid(q)) cat = await Category.findById(q);
    if (!cat) cat = await Category.findOne({ name: q });
    if (!cat) return res.status(404).json({ error: "Category not found" });

    // Include its subcategories and items (optional eager load)
    const subcategories = await SubCategory.find({ category: cat._id });
    const items = await Item.find({
      category: cat._id,
      subCategory: { $exists: false },
    });
    res.json({ category: cat, subcategories, items });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateCategory = async (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;
    const cat = await Category.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    });
    if (!cat) return res.status(404).json({ error: "Category not found" });
    res.json(cat);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
