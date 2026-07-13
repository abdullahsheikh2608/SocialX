import express from "express";
import {
    registerUser,
    loginUser,
    getProfile
} from "../controllers/auth.controller.js";

import { verifyToken } from "../middleware/auth.middleware.js";

const router = express.Router();

router.post("/register", registerUser);
router.post("/login", loginUser);

// Protected Route
router.get("/profile", verifyToken, getProfile);

export default router;