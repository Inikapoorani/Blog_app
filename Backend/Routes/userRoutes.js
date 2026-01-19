import express from "express";
import {
  registerUser,
  loginUser,
  logoutUser,
  userDashboard,me,saveBlog,SavedBlogs
} from "../Controller/userController.js";

import authMiddleware from "../Middleware/authMiddleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);
router.post("/logout", logoutUser);
router.get("/dashboard", authMiddleware, userDashboard);
router.get("/me", authMiddleware,me);
router.patch("/save/:id",authMiddleware,saveBlog);
router.get("/savedblogs",authMiddleware,SavedBlogs);

export const userRoutes=router;