import express from "express";
import cors from "cors";
import mongoose from "mongoose";
import path from "path";
import multer from "multer";
import fs from "fs";

const app = express();
app.use(cors());
app.use(express.json());
app.use("/uploades", express.static("uploades"));

// MongoDB
mongoose.connect("mongodb://localhost:27017/imageCRED")
  .then(() => console.log("MongoDB Connected"))
  .catch(() => console.log("MongoDB Connection Error"));

//  Schema (MATCH FRONTEND)
const productSchema = new mongoose.Schema({
  productName: String,
  mrpPrice: Number,
  sellingPrice: Number,
  image: String
});

const Product = mongoose.model("products", productSchema);

//  Multer storage
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const dir = "uploades/";
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    cb(null, dir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + path.extname(file.originalname));
  }
});

const upload = multer({ storage });

//  CREATE PRODUCT API
app.post("/Createproducts", upload.single("image"), async (req, res) => {
  try {
    const { productName, mrpPrice, sellingPrice } = req.body;

    if (!req.file) {
      return res.status(400).json({ message: "Image is required" });
    }

    const newProduct = new Product({
      productName,
      mrpPrice,
      sellingPrice,
      image: req.file.filename
    });

    await newProduct.save();

    res.status(201).json({
      message: "Product created successfully",
      product: newProduct
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

const port = 3001;
app.listen(port, () => console.log(`Server running on ${port}`));
