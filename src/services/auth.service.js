import bcrypt from "bcrypt";
import pool from "../config/db.js";
import { generateToken } from "../utils/jwt.js";

const createError = (statusCode, message) => {
    const error = new Error(message);
    error.statusCode = statusCode;
    return error;
};

export const registerUserService = async ({ username, email, password }) => {
    if (!username || !email || !password) {
        throw createError(400, "All fields are required");
    }

    const userExists = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    if (userExists.rows.length > 0) {
        throw createError(400, "Email already exists");
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const result = await pool.query(
        `INSERT INTO users (username, email, password)
         VALUES ($1, $2, $3)
         RETURNING id, username, email, created_at`,
        [username, email, hashedPassword]
    );

    return {
        message: "User Registered Successfully",
        user: result.rows[0],
    };
};

export const loginUserService = async ({ email, password }) => {
    if (!email || !password) {
        throw createError(400, "Email and Password are required");
    }

    const result = await pool.query(
        "SELECT * FROM users WHERE email = $1",
        [email]
    );

    if (result.rows.length === 0) {
        throw createError(404, "User not found");
    }

    const user = result.rows[0];
    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
        throw createError(401, "Invalid password");
    }

    const token = generateToken(user);

    return {
        message: "Login Successful",
        token,
        user: {
            id: user.id,
            username: user.username,
            email: user.email,
        },
    };
};

export const getProfileService = async (userId) => {
    const result = await pool.query(
        "SELECT id, username, email, created_at FROM users WHERE id = $1",
        [userId]
    );

    if (result.rows.length === 0) {
        throw createError(404, "User not found");
    }

    return {
        message: "Profile Fetched Successfully",
        user: result.rows[0],
    };
};
