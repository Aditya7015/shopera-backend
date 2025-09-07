import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { getWishlist, toggleWishlist } from "../controllers/userWishlistController.js";

const router = express.Router();
router.get("/", protect, getWishlist);
router.post("/", protect, toggleWishlist);
export default router;
