import jwt from "jsonwebtoken";

export const verifyToken = (req, res, next) => {
    try {
        // Authorization header se token lo
        const authHeader = req.headers.authorization;

        if (!authHeader) {
            return res.status(401).json({
                message: "Access Denied. No Token Provided."
            });
        }

        // "Bearer TOKEN" me se sirf TOKEN nikalo
        const token = authHeader.split(" ")[1];

        // Token verify karo
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // User ki info request me save karo
        req.user = decoded;

        // Next route/controller par jao
        next();

    } catch (error) {
        return res.status(401).json({
            message: "Invalid or Expired Token"
        });
    }
};