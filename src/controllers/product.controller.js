const { Op } = require("sequelize");
const Product = require("../models/product.model.js");
const category = require("../models/category.model.js");

const create = async (req, res) => {
  const { name, price, description, stock, category_id } = req.body;
  try {
    const result = await Product.create({
      name: name,
      price: price,
      description: description,
      stock: stock,
      category_id: category_id,
    });
    res.status(200).json({
      message: "Create Product Succesfully!",
      data: result,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const get = async (req, res) => {
  const search = req.query.search ?? "";
  try {
    const result = await Product.findAll({
      where: {
        name: {
          [Op.like]: `%${search}%`,
        },
      },
    });
    res.status(200).json({
      message: "Find Product Succesfully!",
      data: result,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const getById = async (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ message: "ID parameter is required" });
  }

  try {
    const result = await Product.findOne({
      where: { id }, // Mencari produk berdasarkan ID
      attributes: {
        exclude: ["createdAt", "categoryId", "updatedAt"],
      },
      include: {
        model: category,
        attributes: ["name", "id"],
      },
    });

    if (!result) {
      return res.status(404).json({ message: "Product not found" }); // Jika produk tidak ditemukan
    }
    res.status(200).json({
      message: "Find Product Successfully!",
      data: result, // Menampilkan produk yang ditemukan
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const update = async (req, res) => {
  const { id } = req.params; // ID produk yang akan diupdate
  const { name, price, description, stock, category_id } = req.body;

  try {
    // Menemukan dan memperbarui produk berdasarkan ID
    const [updated] = await Product.update(
      {
        name: name,
        price: price,
        description: description,
        stock: stock,
        category_id: category_id,
      },
      {
        where: { id: id }, // Menentukan ID produk yang akan diperbarui
      }
    );
    if (updated) {
      const updatedProduct = await Product.findByPk(id); // Mengambil data yang sudah diperbarui
      res.status(200).json({
        message: "Product updated successfully!",
        data: updatedProduct,
      });
    } else {
      res.status(404).json({ message: "Product not found!" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

const remove = async (req, res) => {
  const product = await Product.findOne({
    where: {
      id: req.params.id,
    },
  });
  try {
    await product.destroy({
      where: {
        id: product.id,
      },
    });
    res.status(200).json({ message: "Product Delete successfully!" });
  } catch (error) {
    res.status(400).json({ message: error.message });
  }
};

module.exports = {
  create,
  get,
  getById,
  update,
  remove,
};
