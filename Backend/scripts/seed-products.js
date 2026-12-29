import { readFile } from "node:fs/promises";
import { productA } from "../models/product.js";
import { uploadImage } from "../config/cloudinary.js";

export default async function seedProducts() {
  const entries = JSON.parse(await readFile(new URL("../seed-products.json", import.meta.url), "utf8"));
  for (const { id, image, ...product } of entries) {
    if (await productA.exists({ _id: id })) continue;
    const urls = [];
    for (const file of image) {
      const buffer = await readFile(new URL("../seed-images/" + file, import.meta.url));
      urls.push(await uploadImage(buffer));
    }
    await productA.create({ ...product, _id: id, image: urls });
  }
  console.log("Demo product seed complete");
}
