// Signup a new user

import { generateToken } from "../lib/utils.js";
import * as userService from "../services/userService.js";
import logger from "../lib/logger.js";

// Signup a new user
export const signup = async (req, res) => {
    const { fullName, email, password, bio } = req.body;
    try {
        if (!fullName || !email || !password || !bio) {
            return res.status(400).json({ success: false, message: "Missing Details" });
        }

        const newUser = await userService.signupUser({ fullName, email, password, bio });
        const token = generateToken(newUser._id);

        res.status(201).json({
            success: true,
            userData: newUser,
            token,
            message: "Account Created Successfully"
        });
    } catch (error) {
        logger.error(error.message);
        const statusCode = error.message === "Account Already exists" ? 400 : 500;
        res.status(statusCode).json({ success: false, message: error.message });
    }
};

// Controller for login
export const login = async (req, res) => {
    const { email, password } = req.body;
    try {
        if (!email || !password) {
            return res.status(400).json({ success: false, message: "Missing Details" });
        }

        const userData = await userService.loginUser({ email, password });
        const token = generateToken(userData._id);

        res.status(200).json({ success: true, userData, token, message: "Login Successfully" });
    } catch (error) {
        logger.error(error.message);
        const statusCode = error.message === "Invalid credentials" ? 400 : 500;
        res.status(statusCode).json({ success: false, message: error.message });
    }
};

// Controller to check if user is authenticated
export const checkAuth = (req, res) => {
    res.status(200).json({ success: true, user: req.user });
};

// Controller to update user profile details
export const updateProfile = async (req, res) => {
    const { profilePic, bio, fullName } = req.body;
    const userId = req.user._id;
    try {
        const updatedUser = await userService.updateUserProfile(userId, { profilePic, bio, fullName });
        res.status(200).json({ success: true, user: updatedUser });
    } catch (error) {
        logger.error(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};
