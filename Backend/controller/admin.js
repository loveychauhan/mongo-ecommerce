import userModel from "../models/userModel.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";
import { productA } from "../models/product.js";
import orderModel from "../models/orderModel.js";

function session(user) {
  return {
    success: true,
    token: jwt.sign({}, process.env.JWT_SECRET, { subject: String(user._id), expiresIn: "7d", algorithm: "HS256" }),
    user: { _id: user._id, name: user.name, email: user.email, role: user.role || "customer" },
  };
}

export async function home(req, res) {
  res.json({ productData: await productA.find().sort({ date: -1 }) });
}

export async function login(req, res) {
  const { email, password } = req.body;
  if (typeof email !== "string" || typeof password !== "string") {
    return res.status(400).json({ success: false, message: "Email and password required" });
  }
  const user = await userModel.findOne({ email: email.trim().toLowerCase() }).select("+password");
  if (!user || !(await bcrypt.compare(password, user.password))) {
    return res.status(401).json({ success: false, message: "Invalid email or password" });
  }
  res.json(session(user));
}

export async function signUp(req, res) {
  const { name, email, password } = req.body;
  if (typeof name !== "string" || !name.trim() || typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) ||
      typeof password !== "string" || password.length < 8 || Buffer.byteLength(password) > 72) {
    return res.status(400).json({ success: false, message: "Enter a name, valid email and password of 8–72 bytes" });
  }
  const normalized = email.trim().toLowerCase();
  if (await userModel.findOne({ email: normalized })) {
    return res.status(409).json({ success: false, message: "Email already registered" });
  }
  const user = await userModel.create({ name: name.trim(), email: normalized, password: await bcrypt.hash(password, 12) });
  res.status(201).json(session(user));
}

export async function orders(req, res) {
  res.json({ success: true, cartData: await orderModel.find({ userId: req.user.id }).sort({ date: -1 }) });
}

export async function showOrderItem(req, res) {
  res.json({ status: true, data: await orderModel.find().sort({ date: -1 }) });
}
