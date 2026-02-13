import mongoose from "mongoose";
import logger from "./logger.js";
import config from "./config.js";

//Function to connect to the mongodb database
export const connectDB = async () => {
    try {
        await mongoose.connect(config.mongodb.uri);
        logger.info('Database Connected Successfully');
    } catch (error) {
        logger.error('Database Connection Failed', error.message);
    }
}
