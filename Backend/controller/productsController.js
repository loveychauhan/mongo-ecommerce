import { randomUUID } from "node:crypto";
import { productA } from "../models/product.js";
import { uploadImage } from "../config/cloudinary.js";

export async function productList(req, res) {
  const { name, description, category, subCategory, price, sizes, bestseller } = req.body;
  let parsedSizes;
  try { parsedSizes = JSON.parse(sizes); } catch { parsedSizes = null; }
  if (![name, description, category, subCategory].every(v => typeof v === "string" && v.trim()) ||
      !Number.isFinite(Number(price)) || Number(price) <= 0 ||
      !Array.isArray(parsedSizes) || !parsedSizes.length ||
      !parsedSizes.every(s => ["S", "M", "L", "XL", "XXL"].includes(s)) ||
      !["Men", "Women", "Kids"].includes(category) ||
      !["Topwear", "Bottomwear", "WinterWear"].includes(subCategory) ||
      !req.files?.length) {
    return res.status(400).json({ success: false, message: "Valid product details and at least one image are required" });
  }
  const image = await Promise.all(req.files.map(file => uploadImage(file.buffer)));
  const product = await productA.create({
    _id: randomUUID(), name: name.trim(), description: description.trim(), category, subCategory,
    price: String(Number(price)), sizes: parsedSizes, bestseller: bestseller === "true", image,
  });
  res.status(201).json({ success: true, product });
}
