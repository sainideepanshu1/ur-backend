import Category from "../models/Category.model.js";
import AppError from "../utils/appError.js";

// @desc    Add a new category
// @route   POST /api/categories
// @access  Admin
export const addCategory = async (req, res, next) => {
  try {
    const {
      name,
      slug,
      description,
      amountInOneCubicMeter,
      orderBy,
      subcollections,
    } = req.body;

    if (!name) throw new AppError("Category name is required", 400);
    if (!slug) throw new AppError("Category slug is required", 400);

    // 🔹 Check name exists
    const nameExists = await Category.findOne({ name });
    if (nameExists) throw new AppError("Category name already exists", 400);

    // 🔹 Check slug exists
    const slugExists = await Category.findOne({ slug });
    if (slugExists) throw new AppError("Category slug already exists", 400);

    // 🔹 Check subcollection slugs across DB
    if (subcollections && subcollections.length > 0) {
      const requestedSlugs = subcollections.map((sc) => sc.slug);

      // find any category that already has these subcollection slugs
      const existing = await Category.find({
        "subCollections.slug": { $in: requestedSlugs },
      });

      if (existing.length > 0) {
        // collect all conflicting slugs
        const existingSlugs = existing.flatMap((cat) =>
          cat.subCollections
            .filter((sc) => requestedSlugs.includes(sc.slug))
            .map((sc) => sc.slug)
        );

        throw new AppError(
          `Subcollection slug(s) already exist: ${[
            ...new Set(existingSlugs),
          ].join(", ")}`,
          400
        );
      }
    }

    // 🔹 Create category
    const category = await Category.create({
      name,
      slug,
      description: description || "",
      subCollections: subcollections,
      amountInOneCubicMeter: amountInOneCubicMeter || 0,
      orderBy: orderBy || 0,
      image: req.file ? `/uploads/${req.file.filename}` : "",
    });

    res.status(201).json({
      success: true,
      message: "Category added successfully",
      category,
    });
  } catch (err) {
    next(err);
  }
};

// @desc    Get all categories
// @route   GET /api/categories
// @access  Public
export const getCategories = async (req, res, next) => {
  try {
    const categories = await Category.find({ isDeleted: false }).sort({
      orderBy: 1,
    });
    res.status(200).json({ success: true, categories });
  } catch (err) {
    next(err);
  }
};

// @desc    Get category by ID
// @route   GET /api/categories/:id
// @access  Public
export const getCategoryById = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category || category.isDeleted) {
      throw new AppError("Category not found", 404);
    }
    res.json({ success: true, category });
  } catch (err) {
    next(err);
  }
};

// @desc    Update a category
// @route   PUT /api/categories/:id
// @access  Admin
export const updateCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category || category.isDeleted) {
      throw new AppError("Category not found", 404);
    }

    const { name, description, image, amountInOneCubicMeter, orderBy, status } =
      req.body;

    category.name = name || category.name;
    category.description = description || category.description;
    category.image = image || category.image;
    category.amountInOneCubicMeter =
      amountInOneCubicMeter ?? category.amountInOneCubicMeter;
    category.orderBy = orderBy ?? category.orderBy;
    if (status !== undefined) category.status = status;

    await category.save();

    res.json({ success: true, message: "Category updated", category });
  } catch (err) {
    next(err);
  }
};

// @desc    Soft delete a category
// @route   DELETE /api/categories/:id
// @access  Admin
export const deleteCategory = async (req, res, next) => {
  try {
    const category = await Category.findById(req.params.id);
    if (!category || category.isDeleted) {
      throw new AppError("Category not found", 404);
    }

    category.isDeleted = true;
    await category.save();

    res.json({ success: true, message: "Category deleted successfully" });
  } catch (err) {
    next(err);
  }
};
