import Category from "../models/Category.model.js";
import Product from "../models/Product.model.js";
import AppError from "../utils/appError.js";

// @access  Admin

export const addProduct = async (req, res, next) => {
  try {
    console.log("req.body:", req.body);
    console.log("file:", req.file);
    console.log("file(s):", req.files);

    const {
      name,
      slug,
      description,
      price,
      discountedPrice,
      customization,
      brand,
      images,
      variants,
      stock,
      weight,
      amountInOneCubicMeter,
      orderBy,
    } = req.body;

    // Validate required fields
    if (
      !name ||
      !description ||
      !price ||
      !req.body.categories ||
      !slug ||
      !stock
    ) {
      throw new AppError("Please provide all required fields", 400);
    }

    // Check if slug already exists
    const slugExists = await Product.findOne({ slug });
    if (slugExists) {
      throw new AppError("Product slug already exists", 400);
    }

    // // Handle images (single or multiple)
    // if (req.files && req.files.length > 0) {
    //   images = req.files.map((file, index) => ({
    //     url: `/uploads/${file.filename}`,
    //     isDefault: index === 0,
    //   }));
    // } else if (req.file) {
    //   images.push({
    //     url: `/uploads/${req.file.filename}`,
    //     isDefault: true,
    //   });
    // }

    // Handle categories
    let categories = req.body.categories;
    if (categories && typeof categories === "string") {
      categories = categories.trim().startsWith("[")
        ? JSON.parse(categories)
        : [categories];
    }

    // Handle subCollections
    let subCollections = req.body.subCategories || [];
    if (subCollections && typeof subCollections === "string") {
      subCollections = subCollections.trim().startsWith("[")
        ? JSON.parse(subCollections)
        : [subCollections];
    }

    // Handle customization
    let customizationData = customization || {};
    if (customizationData && typeof customizationData === "string") {
      try {
        customizationData = JSON.parse(customizationData);
      } catch (err) {
        return res
          .status(400)
          .json({ message: "Invalid customization format" });
      }
    }

    // Create product
    const product = await Product.create({
      name,
      slug,
      description,
      price,
      discountedPrice,
      categories,
      subCollections,
      customization: customizationData,
      brand: brand || "Generic",
      stock,
      weight: weight || 0,
      amountInOneCubicMeter: amountInOneCubicMeter || 0,
      images: JSON.parse(images),
      variants: JSON.parse(variants),
      orderBy: orderBy || 0,
    });

    res.status(201).json({
      success: true,
      message: "Product added successfully",
      product,
    });
  } catch (error) {
    console.error("Error adding product:", error);
    next(error);
  }
};

export const freshArrivals = async (req, res) => {
  try {
    // Fetch latest 10 products (sorted by creation date, newest first)
    const products = await Product.find({ status: true })
      .sort({ createdAt: -1 })
      .limit(4);

    res.status(200).json({
      success: true,
      count: products.length,
      products,
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: "Failed to fetch fresh arrivals",
      error: error.message,
    });
  }
};

export const getProducts = async (req, res, next) => {
  try {
    const { page = 1, limit = 10, category, search } = req.query;

    const query = { isDeleted: false };

    // ✅ Filter by category
    if (category) {
      query.categories = category; // expects category ID
    }

    // ✅ Search by name/description
    if (search) {
      query.$or = [
        { name: { $regex: search, $options: "i" } },
        { description: { $regex: search, $options: "i" } },
      ];
    }

    // ✅ Pagination
    const skip = (page - 1) * limit;

    const products = await Product.find(query)
      .populate("categories", "name") // only return category name & id
      .skip(skip)
      .limit(Number(limit))
      .sort({ createdAt: -1 });

    const total = await Product.countDocuments(query);

    res.status(200).json({
      success: true,
      total,
      page: Number(page),
      pages: Math.ceil(total / limit),
      products,
    });
  } catch (error) {
    next(error || new AppError("Failed to fetch products", 500));
  }
};

export const getProductsByCategory = async (req, res, next) => {
  try {
    const { slug } = req.params;
    console.log("Slug param received:", slug);

    const category = await Category.findOne({
      $or: [{ slug }, { "subCollections.slug": slug }],
    });
    console.log("Category query result:", category);

    if (!category) {
      throw new AppError("Category not found", 404);
    }

    let products = [];
    let responseCategory = {};

    if (category.slug === slug) {
      console.log("Main category case");
      console.log("Product query for main category:", {
        categories: category._id,
      });

      products = await Product.find({ categories: category._id });
      console.log("Products found:", products.length);

      responseCategory = {
        _id: category._id,
        name: category.name,
        slug: category.slug,
      };
    } else {
      console.log("Subcollection case");
      const sub = category.subCollections.find((s) => s.slug === slug);
      console.log("Matched subcollection:", sub);

      if (sub) {
        console.log("Product query for subcollection:", {
          subCollections: sub._id,
        });
        products = await Product.find({ subCollections: sub._id });
        console.log("Products found:", products.length);

        responseCategory = {
          _id: category._id,
          name: category.name,
          slug: category.slug,
          subCollection: {
            id: sub._id,
            name: sub.name,
            slug: sub.slug,
          },
        };
      }
    }

    return res.status(200).json({
      success: true,
      category: responseCategory,
      products,
    });
  } catch (err) {
    console.error("Error in getProductsByCategory:", err);
    next(err);
  }
};

export const getProductBySlug = async (req, res) => {
  try {
    const { slug } = req.params;

    // Find product by slug
    const product = await Product.findOne({
      slug,
      status: true,
      isDeleted: false,
    }).populate("categories");

    if (!product) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.status(200).json({ success: true, product });
  } catch (error) {
    console.error("Error fetching product by slug:", error);
    res.status(500).json({ message: "Server Error" });
  }
};

export const uploadImages = async (req, res) => {
  let images = [];
  if (req.files && req.files.length > 0) {
    images = req.files.map((file, index) => ({
      url: `/uploads/${file.filename}`,
      isDefault: index === 0, // first image as default
    }));
  }
  res.status(201).json({
    success: true,
    images,
  });
};
