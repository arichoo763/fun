require("dotenv").config();

const express = require("express");
const app = express();
const port = process.env.PORT || 4000;

const categoryRouter = require("./src/routes/category.route");
const productRouter = require("./src/routes/product.route");
const db = require("./src/config/database");

app.use(express.json());
app.use(express.urlencoded({ extended: true }));

(async () => {
  await db.sync();
})();

app.use("/product", productRouter);
app.use("/category", categoryRouter);

app.listen(port, () => {
  console.log(`Server running on port: ${port}`);
});
