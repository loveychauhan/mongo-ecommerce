import express from "express";
import AuthUser from "../middleware/AuthUser.js";
import { placeOrder } from "../controller/paymentController.js";
import { orders } from "../controller/admin.js";
const router = express.Router();
router.post("/placeorder", AuthUser, placeOrder);
router.post("/orders", AuthUser, orders);
export default router;
