import userModel from "../models/userModel.js";

export default async function AdminOnly(req, res, next) {
  try {
    const user = await userModel.findById(req.user.id).select("role");
    if (user?.role !== "admin") {
      return res.status(403).json({ success: false, message: "Admin access required" });
    }
    next();
  } catch (error) {
    next(error);
  }
}
