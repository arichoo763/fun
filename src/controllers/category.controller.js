const Category = require("../models/category.model.js");

const create = async (req, res) => {
  const { name } = req.body;
  try {
    const result = await Category.create({
      name: name,
    });
    res.status(201).json({
      message: "Create category succesfully!",
      data: result,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const get = async (req, res) => {
  try {
    const response = await Category.findAll({
      attributes: ["id", "name"],
    });
    res.status(200).json({
      message: "Get data succesfully!",
      data: response,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getById = async (req, res) => {
  try {
    // Cari kategori berdasarkan ID
    const categoryByid = await Category.findOne({
      where: {
        id: req.params.id,
      },
    });
    res.status(201).json({
      message: "Search category succesfully!",
      data: categoryByid,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const update = async (req, res) => {
  try {
    const categoryByid = await Category.findOne({
      where: {
        id: req.params.id,
      },
    });

    if (!categoryByid) {
      return res.status(404).json({ message: "Category not found" });
    }
    // Update kategori dengan data dari req.body
    await categoryByid.update(req.body);

    res.status(201).json({
      message: "Update category succesfully!",
      data: categoryByid,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const remove = async (req, res) => {
  try {
    const deleteCategory = await Category.findOne({
      where: {
        id: req.params.id,
      },
    });

    if (!deleteCategory) {
      return res.status(404).json({ message: "Data not found!" });
    }

    await deleteCategory.destroy();
    res.status(200).json({
      message: "Category deleted successfully!",
      data: deleteCategory,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = {
  create,
  get,
  getById,
  update,
  remove,
};
