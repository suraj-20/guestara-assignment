const Item = require("../models/Item");
const Category = require("../models/Category");
const SubCategory = require("../models/SubCategory");
const mongoose = require("mongoose");

exports.createItem = async (req, res) => {
  try {
    const {
      name,
      image,
      description,
      category: categoryId,
      subCategory: subCategoryId,
      taxApplicability,
      tax,
      baseAmount,
      discount,
    } = req.body;

    if (!name || !categoryId || baseAmount == null) {
      return res
        .status(400)
        .json({ error: "name, category and baseAmount are required" });
    }

    // Validate category
    const category = await Category.findById(categoryId);
    if (!category) return res.status(404).json({ error: "Category not found" });

    // If subCategory provided, validate it belongs to category
    let subCategory = null;
    if (subCategoryId) {
      subCategory = await SubCategory.findById(subCategoryId);
      if (!subCategory)
        return res.status(404).json({ error: "SubCategory not found" });
      if (String(subCategory.category) !== String(categoryId)) {
        return res
          .status(400)
          .json({ error: "SubCategory does not belong to Category" });
      }
    }

    // If tax fields are not provided, use subcategory defaults (if present) or category defaults
    let finalTaxApplicability = taxApplicability;
    let finalTax = tax;

    if (finalTaxApplicability == null) {
      if (subCategory)
        finalTaxApplicability =
          typeof subCategory.taxApplicability === "boolean"
            ? subCategory.taxApplicability
            : category.taxApplicability;
      else finalTaxApplicability = category.taxApplicability;
    }

    if (finalTax == null) {
      if (subCategory && typeof subCategory.tax === "number")
        finalTax = subCategory.tax;
      else finalTax = category.tax;
    }

    const newItem = await Item.create({
      name,
      image,
      description,
      category: categoryId,
      subCategory: subCategoryId,
      taxApplicability: finalTaxApplicability,
      tax: finalTax,
      baseAmount,
      discount: discount || 0,
      // totalAmount auto-calculated in pre-validate hook
    });

    res.status(201).json(newItem);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getAllItems = async (req, res) => {
  try {
    const items = await Item.find()
      .populate("category", "name")
      .populate("subCategory", "name");
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getItemsByCategory = async (req, res) => {
  try {
    const categoryId = req.params.categoryId;
    const items = await Item.find({ category: categoryId }).populate(
      "subCategory",
      "name"
    );
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getItemsBySubCategory = async (req, res) => {
  try {
    const subCategoryId = req.params.subCategoryId;
    const items = await Item.find({ subCategory: subCategoryId }).populate(
      "category",
      "name"
    );
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.getItemByIdOrName = async (req, res) => {
  try {
    const q = req.params.id;
    let item = null;
    if (mongoose.Types.ObjectId.isValid(q))
      item = await Item.findById(q)
        .populate("category")
        .populate("subCategory");
    if (!item)
      item = await Item.findOne({ name: q })
        .populate("category")
        .populate("subCategory");
    if (!item) return res.status(404).json({ error: "Item not found" });
    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.updateItem = async (req, res) => {
  try {
    const id = req.params.id;
    const updates = req.body;
    const item = await Item.findById(id);
    if (!item) return res.status(404).json({ error: "Item not found" });

    Object.assign(item, updates);
    await item.validate();
    await item.save();

    res.json(item);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

exports.searchItemByName = async (req, res) => {
  try {
    const q = req.params.q;
    // case-insensitive partial match
    const items = await Item.find({ name: { $regex: q, $options: "i" } })
      .limit(50)
      .populate("category", "name")
      .populate("subCategory", "name");
    res.json(items);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
