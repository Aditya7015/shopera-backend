import express from "express";
const router = express.Router();
import {
  addOrderItems,
  getMyOrders,
  getOrders,
  updateOrderToDelivered,
  getOrderById,
} from "../controllers/orderController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";

// User creates order
router.post("/", protect, addOrderItems);

// User fetches their orders
router.get("/myorders", protect, getMyOrders);

// Admin fetches all orders
router.get("/", protect, authorize(["admin"]), getOrders);

// Admin marks order as delivered
router.put("/:id/deliver", protect, authorize(["admin"]), updateOrderToDelivered);

// User fetches single order by ID
router.get("/:id", protect, getOrderById);

export default router;
