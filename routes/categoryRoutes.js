const express = require("express");
const router = express.Router();
const ctrl = require("../controllers/categoryController");

router.post("/", ctrl.createCategory); // create category
router.get("/", ctrl.getAllCategories); // get all categories
router.get("/:id", ctrl.getCategoryByIdOrName); // get by id or name
router.put("/:id", ctrl.updateCategory); // edit category

module.exports = router;
