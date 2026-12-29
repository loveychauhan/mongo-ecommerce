import express from "express";
import { home, login, signUp } from "../controller/admin.js";
import LoginLimit from "../middleware/LoginLimit.js";
const router = express.Router();
router.post("/login", LoginLimit, login);
router.post("/signUp", LoginLimit, signUp);
router.post("/", home);
router.get("/products", home);
export default router;
