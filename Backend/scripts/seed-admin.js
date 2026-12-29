import "dotenv/config";
import bcrypt from "bcrypt";
import mongoose from "mongoose";
import { pathToFileURL } from "node:url";
import connectDb from "../config/db.js";
import userModel from "../models/userModel.js";

export async function seedAdmin() {
  const email = process.env.ADMIN_EMAIL?.trim().toLowerCase();
  const password = process.env.ADMIN_PASSWORD;
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) || !password || password.length < 12 || Buffer.byteLength(password) > 72) {
    throw new Error("Set ADMIN_EMAIL and an ADMIN_PASSWORD of 12–72 bytes");
  }
  const existing = await userModel.findOne({ email });
  if (existing) {
    if (existing.role !== "admin") throw new Error("Admin email belongs to an existing customer");
    console.log("Admin already exists; no changes made");
    return;
  }
  await userModel.create({ name: "Neu Admin", email, password: await bcrypt.hash(password, 12), role: "admin" });
  console.log("Admin created");
}

if (process.argv[1] && pathToFileURL(process.argv[1]).href === import.meta.url) {
  await connectDb();
  try { await seedAdmin(); } finally { await mongoose.disconnect(); }
}
