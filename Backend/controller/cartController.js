import userModel from "../models/userModel.js";
import { productA } from "../models/product.js";

export async function getCartItem(req, res) {
  const user = await userModel.findById(req.user.id);
  if (!user) return res.status(401).json({ success: false, message: "User not found" });
  res.json({ success: true, cartData: user.cartData || {} });
}

async function changeCart(req, res, increment) {
  const { id, size, quantity } = req.body;
  if (typeof id !== "string" || typeof size !== "string") {
    return res.status(400).json({ success: false, message: "Invalid cart item" });
  }
  const product = await productA.findById(id);
  if (!product?.sizes?.includes(size)) return res.status(400).json({ success: false, message: "Invalid product or size" });
  const user = await userModel.findById(req.user.id);
  if (!user) return res.status(401).json({ success: false, message: "User not found" });
  const cart = user.cartData || {};
  const next = increment ? (cart[id]?.[size] || 0) + 1 : quantity;
  if (!Number.isInteger(next) || next < 0 || next > 99) {
    return res.status(400).json({ success: false, message: "Invalid quantity" });
  }
  cart[id] ||= {};
  if (next) cart[id][size] = next;
  else delete cart[id][size];
  if (!Object.keys(cart[id]).length) delete cart[id];
  user.cartData = cart;
  user.markModified("cartData");
  await user.save();
  res.json({ success: true, cartData: cart });
}
export const cartItem = (req, res) => changeCart(req, res, true);
export const updateCartItem = (req, res) => changeCart(req, res, false);
