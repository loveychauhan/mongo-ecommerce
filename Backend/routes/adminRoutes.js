import express from "express";
import AuthUser from "../middleware/AuthUser.js";
import AdminOnly from "../middleware/AdminOnly.js";
import upload from "../utitlity/multer.js";
import { productList } from "../controller/productsController.js";
import { showOrderItem } from "../controller/admin.js";

const router = express.Router();
router.post("/sendData", AuthUser, AdminOnly, upload.array("image", 4), productList);
router.post("/show-order", AuthUser, AdminOnly, showOrderItem);
router.post("/admin-session", AuthUser, AdminOnly, (req, res) => res.json({ success: true }));
export default router;
