import orderModel from "../models/orderModel.js";
import userModel from "../models/userModel.js";
import { productA } from "../models/product.js";

export async function placeOrder(req, res) {
  const { userDetails } = req.body;
  const user = await userModel.findById(req.user.id);
  if (!user) return res.status(401).json({ success: false, message: "User not found" });
  const required = ["firstName", "lastName", "email", "street", "city", "state", "zipCode", "country", "phoneNumber"];
  if (!userDetails || !required.every(k => typeof userDetails[k] === "string" && userDetails[k].trim())) {
    return res.status(400).json({ success: false, message: "Complete delivery details required" });
  }
  const items = [];
  for (const [id, sizes] of Object.entries(user.cartData || {})) {
    const product = await productA.findById(id);
    if (!product) continue;
    for (const [size, quantity] of Object.entries(sizes || {})) {
      if (!product.sizes.includes(size) || !Number.isInteger(quantity) || quantity < 1 || quantity > 99) continue;
      items.push({ _id: product._id, name: product.name, image: product.image, price: Number(product.price), size, quantity });
    }
  }
  if (!items.length) return res.status(400).json({ success: false, message: "Cart is empty" });
  const amount = items.reduce((sum, item) => sum + item.price * item.quantity, 10);
  const formData = Object.fromEntries(required.map(k => [k, userDetails[k].trim().slice(0, 250)]));
  await orderModel.create({ userId: req.user.id, formData, cartData: items, amount: String(amount), paymentMethod: "cod" });
  user.cartData = {};
  user.markModified("cartData");
  await user.save();
  res.json({ success: true, message: "Order placed" });
}
