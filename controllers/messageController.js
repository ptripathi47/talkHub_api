import { io, userSocketMap } from "../server.js";
import * as messageService from "../services/messageService.js";
import logger from "../lib/logger.js";

// Get all users except the logged in user
export const getUsersForSidebar = async (req, res) => {
    try {
        const userId = req.user._id;
        const { filteredUsers, unseenMessages } = await messageService.getSidebarUsers(userId);

        res.status(200).json({ success: true, users: filteredUsers, unseenMessages });
    } catch (error) {
        logger.error(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Get all messages for selected user
export const getMessages = async (req, res) => {
    try {
        const { id: selectedUserId } = req.params;
        const myId = req.user._id;

        const messages = await messageService.getConversationMessages(myId, selectedUserId);

        res.status(200).json({ success: true, messages });
    } catch (error) {
        logger.error(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// API to mark message as seen using message id
export const markMessageAsSeen = async (req, res) => {
    try {
        const { id } = req.params;
        await messageService.updateMessageStatus(id);
        res.status(200).json({ success: true });
    } catch (error) {
        logger.error(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};

// Send message to selected user
export const sendMessage = async (req, res) => {
    try {
        const { text, image } = req.body;
        const receiverId = req.params.id;
        const senderId = req.user._id;

        const newMessage = await messageService.createNewMessage(senderId, receiverId, { text, image });

        // Emit the new message to the receiver's socket
        const receiverSocketId = userSocketMap[receiverId];
        if (receiverSocketId) {
            io.to(receiverSocketId).emit("newMessage", newMessage);
        }

        res.status(201).json({ success: true, newMessage });
    } catch (error) {
        logger.error(error.message);
        res.status(500).json({ success: false, message: error.message });
    }
};
