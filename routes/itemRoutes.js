const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/itemController");

router.post("/", ctrl.createItem); // create item (under category or subCategory)
router.get("/", ctrl.getAllItems);
router.get("/category/:categoryId", ctrl.getItemsByCategory);
router.get("/subcategory/:subCategoryId", ctrl.getItemsBySubCategory);
router.get("/:id", ctrl.getItemByIdOrName);
router.put("/:id", ctrl.updateItem);

// search
router.get("/search/name/:q", ctrl.searchItemByName);

module.exports = router;
