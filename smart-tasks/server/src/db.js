import mongoose from "mongoose";

export async function connectDb() {
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("Database connected")
    }catch(err) {
        console.log("Mongodb connection failed: ", err.message)
        process.exit()
    }
}