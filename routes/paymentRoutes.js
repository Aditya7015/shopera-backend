// routes/paymentRoutes.js
import express from "express";
import { mockPayment } from "../controllers/mockPaymentController.js";

const router = express.Router();

router.post("/mock", mockPayment);

export default router;
