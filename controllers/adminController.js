import asyncHandler from "express-async-handler";
import User from "../models/User.js";
import Order from "../models/orderModel.js";
import Product from "../models/productModel.js";

export const getAdminStats = asyncHandler(async (req, res) => {
  const [users, orders, paidAgg, pending, topProducts] = await Promise.all([
    User.countDocuments(),
    Order.countDocuments(),
    Order.aggregate([{ $match: { isPaid: true } }, { $group: { _id: null, total: { $sum: "$totalPrice" } } }]),
    Order.countDocuments({ isPaid: false }),
    Product.aggregate([
      { $project: { name: 1, numReviews: 1, rating: 1 } },
      { $sort: { rating: -1, numReviews: -1 } },
      { $limit: 5 },
    ]),
  ]);

  res.json({
    totalUsers: users,
    totalOrders: orders,
    totalSales: paidAgg[0]?.total || 0,
    pendingOrders: pending,
    topProducts,
  });
});

// Optional: sales by day/month
export const getSalesSeries = asyncHandler(async (req, res) => {
  const by = req.query.by === "month" ? "%Y-%m" : "%Y-%m-%d";
  const series = await Order.aggregate([
    { $match: { isPaid: true } },
    { $group: { _id: { $dateToString: { format: by, date: "$paidAt" } }, total: { $sum: "$totalPrice" } } },
    { $sort: { _id: 1 } },
  ]);
  res.json(series);
});
