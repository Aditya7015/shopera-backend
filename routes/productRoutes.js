import express from "express";
const router = express.Router();
import {
  getProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
} from "../controllers/productController.js";
import { protect } from "../middleware/authMiddleware.js";
import { authorize } from "../middleware/roleMiddleware.js";
import { createProductReview } from "../controllers/productController.js";

// Public
router.route("/").get(getProducts);
router.route("/:id").get(getProductById);

// Admin only
router.route("/")
  .post(protect, authorize(["admin"]), createProduct);

router.route("/:id")
  .put(protect, authorize(["admin"]), updateProduct)
  .delete(protect, authorize(["admin"]), deleteProduct);

router.post("/:id/reviews", protect, createProductReview);


export default router;
