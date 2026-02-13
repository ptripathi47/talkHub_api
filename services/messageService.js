import User from "../models/User.js";
import Message from "../models/Message.js";
import cloudinary from "../lib/cloudinary.js";

export const getSidebarUsers = async (userId) => {
    try {
        const filteredUsers = await User.find({ _id: { $ne: userId } }).select("-password");

        // Count number of messages not seen
        const unseenMessages = {};
        const promises = filteredUsers.map(async (user) => {
            const messages = await Message.find({ senderId: user._id, receiverId: userId, seen: false });
            if (messages.length > 0) {
                unseenMessages[user._id] = messages.length;
            }
        });
        await Promise.all(promises);

        return { filteredUsers, unseenMessages };
    } catch (error) {
        throw error;
    }
};

export const getConversationMessages = async (myId, selectedUserId) => {
    try {
        const messages = await Message.find({
            $or: [
                { senderId: myId, receiverId: selectedUserId },
                { senderId: selectedUserId, receiverId: myId },
            ]
        });

        await Message.updateMany({ senderId: selectedUserId, receiverId: myId }, { seen: true });

        return messages;
    } catch (error) {
        throw error;
    }
};

export const updateMessageStatus = async (messageId) => {
    try {
        await Message.findByIdAndUpdate(messageId, { seen: true });
    } catch (error) {
        throw error;
    }
};

export const createNewMessage = async (senderId, receiverId, { text, image }) => {
    try {
        let imageUrl;
        if (image) {
            const uploadResponse = await cloudinary.uploader.upload(image);
            imageUrl = uploadResponse.secure_url;
        }

        const newMessage = await Message.create({
            senderId,
            receiverId,
            text,
            image: imageUrl
        });

        return newMessage;
    } catch (error) {
        throw error;
    }
};
