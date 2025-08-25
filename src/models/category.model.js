const { Sequelize } = require("sequelize");

const db = require("../config/database.js");

const { DataTypes } = Sequelize;

const Category = db.define(
  "category",
  {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      validate: {
        notEmpty: true,
        len: [3, 100],
      },
    },
  },
  {
    freezeTableName: true,
  }
);

module.exports = Category;
