// controllers/cartController.js
import asyncHandler from "express-async-handler";
import Cart from "../models/cartModel.js";
import Product from "../models/productModel.js";

// GET /api/cart/me  -> returns (and auto-creates) the user's cart
export const getMyCart = asyncHandler(async (req, res) => {
  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });
  res.json(cart);
});

// POST /api/cart/items  { productId, qty }
export const addItem = asyncHandler(async (req, res) => {
  const { productId, qty } = req.body;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: "Product not found" });
  if (product.countInStock < qty) return res.status(400).json({ message: "Insufficient stock" });

  let cart = await Cart.findOne({ user: req.user._id });
  if (!cart) cart = await Cart.create({ user: req.user._id, items: [] });

  const idx = cart.items.findIndex(i => i.product.toString() === productId);
  const baseItem = {
    product: product._id,
    name: product.name,
    image: product.image,
    price: product.price,
  };

  if (idx > -1) {
    cart.items[idx].qty += qty;
  } else {
    cart.items.push({ ...baseItem, qty });
  }
  await cart.save();
  res.status(201).json(cart);
});

// PUT /api/cart/items/:productId  { qty }
export const updateItemQty = asyncHandler(async (req, res) => {
  const { qty } = req.body;
  const { productId } = req.params;
  const product = await Product.findById(productId);
  if (!product) return res.status(404).json({ message: "Product not found" });
  if (product.countInStock < qty) return res.status(400).json({ message: "Insufficient stock" });

  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  const idx = cart.items.findIndex(i => i.product.toString() === productId);
  if (idx === -1) return res.status(404).json({ message: "Item not in cart" });

  if (qty <= 0) {
    cart.items.splice(idx, 1);
  } else {
    cart.items[idx].qty = qty;
  }

  await cart.save();
  res.json(cart);
});

// DELETE /api/cart/items/:productId
export const removeItem = asyncHandler(async (req, res) => {
  const { productId } = req.params;
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });

  cart.items = cart.items.filter(i => i.product.toString() !== productId);
  await cart.save();
  res.json(cart);
});

// DELETE /api/cart  -> clear cart
export const clearCart = asyncHandler(async (req, res) => {
  const cart = await Cart.findOne({ user: req.user._id });
  if (!cart) return res.status(404).json({ message: "Cart not found" });
  cart.items = [];
  await cart.save();
  res.json(cart);
});
