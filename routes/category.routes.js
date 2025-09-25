import express from "express";
import {
  addCategory,
  getCategories,
  getCategoryById,
  updateCategory,
  deleteCategory,
} from "../controllers/category.controllers.js";
import { isAdmin } from "../middlewares/admin.middleware.js";
import { upload } from "../middlewares/upload.middleware.js";

const router = express.Router();

// @route   POST /api/categories
// @desc    Add a new category (Admin only)
router.post("/", isAdmin, upload.single("image"), addCategory);

// @route   GET /api/categories
// @desc    Get all categories
router.get("/", getCategories);

// @route   GET /api/categories/:id
// @desc    Get category by ID
router.get("/:id", getCategoryById);

// @route   PUT /api/categories/:id
// @desc    Update category (Admin only)
router.put("/:id", isAdmin, updateCategory);

// @route   DELETE /api/categories/:id
// @desc    Soft delete category (Admin only)
router.delete("/:id", isAdmin, deleteCategory);

export default router;
