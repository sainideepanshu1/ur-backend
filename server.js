import app from "./src/app.js";
import express from "express";
import dotenv from "dotenv";
import dbConnect from "./config/dbConnect.js";
import cors from "cors";
import morgan from "morgan";

import authRoutes from "./routes/auth.routes.js";
import productRoutes from "./routes/product.routes.js";
import collectionRoutes from "./routes/category.routes.js";
import errorHandler from "./middlewares/error.middleware.js";
import cookieParser from "cookie-parser";

dotenv.config({ quiet: true });

// Connect to MongoDB
dbConnect();

const PORT = process.env.PORT || 5000;

// ----------------- MIDDLEWARE -----------------
app.use(cookieParser());
app.use(morgan("dev"));
app.use(express.json());
app.use(
  cors({
    origin: ["http://localhost:5173", "http://localhost:5174"],
    credentials: true,
  })
);

// Serve uploaded files (optional, if using Multer)
app.use("/uploads", express.static("uploads"));

// ----------------- ROUTES -----------------
app.use("/api/auth", authRoutes);
app.use("/api/products", productRoutes);
app.use("/api/collections", collectionRoutes);

// ----------------- ERROR HANDLER -----------------
// Must be last middleware
app.use(errorHandler);

// ----------------- SERVER -----------------
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
});
