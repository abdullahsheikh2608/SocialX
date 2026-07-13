import express from "express";

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
    res.json({
        message: "SocialX Backend is Running 🚀"
    });
});

export default app;