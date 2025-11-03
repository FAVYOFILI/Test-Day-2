import mongoose from "mongoose";
import "dotenv/config"


export const connectDB = async(): Promise<void> => {
    const MONGODB_URL =  process.env.MONGODB_URL
    if (!MONGODB_URL) {
        console.error("Missing MONGODB in env")
        throw new Error("Missing in MONGODB")
    }
    try {
         await mongoose.connect(MONGODB_URL)
            console.log("Connected to MongoDB")
    } catch (err: any) {
        console.error("An error occurred connecting to MongoDB", err)
        throw err
    }
}