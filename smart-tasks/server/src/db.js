import mongoose from "mongoose";
import { config } from "./config.js";

export async function connectDb() {
    try {
        await mongoose.connect(config.MONGODB_URI);
        console.log("Database connected")
    }catch(err) {
        console.log("Mongodb connection failed: ", err.message)
        process.exit()
    }
}