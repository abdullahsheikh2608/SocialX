import express from "express";
import authRoutes from "./routes/auth.routes.js";

const app = express();

// Middleware
app.use(express.json());

// Home Route
app.get("/", (req, res) => {
    res.json({
        message: "SocialX Backend is Running 🚀"
    });
});

// Authentication Routes
app.use("/api/auth", authRoutes);

export default app;