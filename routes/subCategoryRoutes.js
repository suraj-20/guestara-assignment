const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/subCategoryController");

router.post("/:categoryId", ctrl.createSubCategory); // create subcategory under category
router.get("/", ctrl.getAllSubCategories);
router.get("/category/:categoryId", ctrl.getSubCategoriesByCategory);
router.get("/:id", ctrl.getSubCategoryByIdOrName);
router.put("/:id", ctrl.updateSubCategory);

module.exports = router;
