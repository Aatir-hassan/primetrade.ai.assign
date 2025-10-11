

// backend/routes/authRoutes.js
import express from "express";
import { registerUser, loginUser, getUserProfile, updateUserProfile } from "../Controllers/authcontroller.js";
import protect from "../middleware/authMiddleware.js";

const router = express.Router();

// Public routes
router.post("/signup", registerUser);
router.post("/login", loginUser);

// Private/Protected routes
// Routes that use 'protect' middleware require a valid JWT token
router.route("/profile")
    .get(protect, getUserProfile)
    .put(protect, updateUserProfile);

export default router;
