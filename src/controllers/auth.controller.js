import {
    registerUserService,
    loginUserService,
    getProfileService,
} from "../services/auth.service.js";

export const registerUser = async (req, res) => {
    try {
        const data = await registerUserService(req.body);
        return res.status(201).json(data);
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message,
        });
    }
};

export const loginUser = async (req, res) => {
    try {
        const data = await loginUserService(req.body);
        return res.status(200).json(data);
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message,
        });
    }
};

export const getProfile = async (req, res) => {
    try {
        const data = await getProfileService(req.user.id);
        return res.status(200).json(data);
    } catch (error) {
        return res.status(error.statusCode || 500).json({
            message: error.message,
        });
    }
};