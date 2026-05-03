const mongoose = require("mongoose");

const productSchema = new mongoose.Schema({
  name: String,
  category: String,
  image: String,
  pdf: String,
  description: String
});

module.exports = mongoose.model("Product", productSchema);