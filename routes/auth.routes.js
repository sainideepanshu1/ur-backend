import express from "express";
import {
  googleAuth,
  loginController,
  logout,
  registerController,
} from "../controllers/auth.controllers.js";
import { isAdmin } from "../middlewares/admin.middleware.js";

const router = express.Router();

router.post("/login", loginController);

router.post("/register", registerController);

router.get("/logout", logout);

router.get("/me", isAdmin, (req, res) => {
  res.status(200).json({
    id: req.user._id,
    name: req.user.name,
    email: req.user.email,
    isAdmin: req.user.isAdmin,
  });
});

router.post("/google", googleAuth);

export default router;
