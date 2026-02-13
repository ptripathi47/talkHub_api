import User from "../models/User.js";
import cloudinary from "../lib/cloudinary.js";
import { hashPassword, comparePassword } from "../lib/utils.js";

export const signupUser = async ({ fullName, email, password, bio }) => {
    try {
        const existingUser = await User.findOne({ email });
        if (existingUser) {
            throw new Error("Account Already exists");
        }

        const hashedPassword = await hashPassword(password);

        const newUser = await User.create({
            fullName,
            email,
            password: hashedPassword,
            bio,
        });

        return newUser;
    } catch (error) {
        throw error;
    }
};

export const loginUser = async ({ email, password }) => {
    try {
        const user = await User.findOne({ email });
        if (!user) {
            throw new Error("Invalid credentials");
        }

        const isPasswordCorrect = await comparePassword(password, user.password);
        if (!isPasswordCorrect) {
            throw new Error("Invalid credentials");
        }

        return user;
    } catch (error) {
        throw error;
    }
};

export const updateUserProfile = async (userId, { profilePic, bio, fullName }) => {
    try {
        let updateData = { bio, fullName };

        if (profilePic) {
            const uploadResponse = await cloudinary.uploader.upload(profilePic);
            updateData.profilePic = uploadResponse.secure_url;
        }

        const updatedUser = await User.findByIdAndUpdate(userId, updateData, { new: true });
        return updatedUser;
    } catch (error) {
        throw error;
    }
};

