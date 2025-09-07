import express from "express";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { getAdminStats, getSalesSeries } from "../controllers/adminController.js";

const router = express.Router();
router.get("/stats", protect, authorize(["admin"]), getAdminStats);
router.get("/sales", protect, authorize(["admin"]), getSalesSeries);
export default router;
