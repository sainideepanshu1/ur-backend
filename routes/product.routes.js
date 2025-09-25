import express from "express";
import { isAdmin } from "./../middlewares/admin.middleware.js";
import {
  addProduct,
  freshArrivals,
  getProductBySlug,
  getProducts,
  getProductsByCategory,
  uploadImages, // ✅ controller
  // getProductById,
  // updateProduct,
  // deleteProduct,
} from "../controllers/product.controllers.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = express.Router();

// @route   POST /api/products
// @desc    Add new product (Admin only)
router.post("/", isAdmin, upload.array("images"), addProduct);

// @route   GET /api/products/fresh-arrivals
// @desc    Get fresh arrivals
router.get("/fresh-arrivals", freshArrivals);

// @route   GET /api/products
// @desc    Get all products
router.get("/", getProducts);

// @route   GET /api/products/category/:slug
// @desc    Get products by category slug
router.get("/category/:slug", getProductsByCategory);

router.get("/:slug", getProductBySlug);

// @route   POST /api/products/upload
router.post("/upload", upload.array("images"), uploadImages);

// // @route   GET /api/products/:id
// // @desc    Get single product by ID
// router.get("/:id", getProductById);

// // @route   PUT /api/products/:id
// // @desc    Update product (Admin only)
// router.put("/:id", isAdmin, updateProduct);

// // @route   DELETE /api/products/:id
// // @desc    Delete product (Admin only)
// router.delete("/:id", isAdmin, deleteProduct);

export default router;
