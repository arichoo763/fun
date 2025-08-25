const express = require("express");
const router = express.Router();
const categoryController = require("../controllers/category.controller");

// app.use(express.json());
// app.use(express.urlencoded({ extended: true }));

// GET ALL CATEGORY
router.get("/", categoryController.get);

// GET CATEGORY BY ID
router.get("/:id", categoryController.getById);

// CREATE CATEGORY
router.post("/", categoryController.create);

// UPDATE CATEGORY
router.patch("/:id", categoryController.update);

// DELETE CATEGORY
router.delete("/:id", categoryController.remove);

module.exports = router;
