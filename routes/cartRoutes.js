// routes/cartRoutes.js
import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getMyCart, addItem, updateItemQty, removeItem, clearCart } from "../controllers/cartController.js";

const router = express.Router();

router.get("/me", protect, getMyCart);
router.post("/items", protect, addItem);
router.put("/items/:productId", protect, updateItemQty);
router.delete("/items/:productId", protect, removeItem);
router.delete("/", protect, clearCart);

export default router;
