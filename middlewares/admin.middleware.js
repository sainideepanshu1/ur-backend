import jwt from "jsonwebtoken";
import AppError from "../utils/appError.js";
import User from "../models/User.model.js";

export const isAdmin = async (req, res, next) => {
  try {
    const token = req.cookies.token; // token stored in cookie

    if (!token) {
      return res.status(401).json({ message: "Not authorized, no token" });
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    const user = await User.findById(decoded.id).select("-password");

    if (!user) {
      return res.status(401).json({ message: "User not found" });
    }

    req.user = user; // attach user to request
    next();
  } catch (error) {
    console.log(error);
    return res.status(401).json({ message: "Not authorized" });
  }
};
