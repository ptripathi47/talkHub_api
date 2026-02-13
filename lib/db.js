import mongoose from "mongoose";
import logger from "./logger.js";

//Function to connect to the mongodb database
export const connectDB = async () => {
    try {
        mongoose.connection.on('connected', () => logger.info('Database Connected'));
        await mongoose.connect(`${process.env.MONGODB_URI}/chat-app`)
    } catch (error) {
        logger.error(error);
    }
}
