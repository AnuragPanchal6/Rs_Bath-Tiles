const express = require("express");
const multer = require("multer");
const Product = require("../models/Product");

const router = express.Router();

const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    if (file.mimetype === "application/pdf") {
      cb(null, "uploads/pdfs");
    } else {
      cb(null, "uploads/images");
    }
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + "-" + file.originalname);
  }
});

const upload = multer({ storage });


router.post(
  "/add",
  upload.fields([{ name: "image" }, { name: "pdf" }]),
  async (req, res) => {
    const product = new Product({
      name: req.body.name,
      category: req.body.category,
      image: req.files.image[0].filename,
      pdf: req.files.pdf[0].filename,
      description: req.body.description
    });

    await product.save();
    res.json({ success: true });
  }
);


router.get("/:category", async (req, res) => {
  const products = await Product.find({ category: req.params.category });
  res.json(products);
});

module.exports = router;