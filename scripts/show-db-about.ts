import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config({ path: ".env.local" });

const MONGODB_URI = process.env.MONGODB_URI!;

async function main() {
    console.log("Connecting to MongoDB...");
    await mongoose.connect(MONGODB_URI);
    console.log("Connected.");

    const db = mongoose.connection.db;
    if (!db) {
        throw new Error("Database connection is not established.");
    }

    const aboutDoc = await db.collection("aboutcontents").findOne();
    console.log("About Content Doc in DB:");
    console.dir(aboutDoc, { depth: null });

    const teamDocs = await db.collection("teammembers").find().toArray();
    console.log("Team Members in DB:");
    console.dir(teamDocs, { depth: null });

    await mongoose.disconnect();
}

main().catch(console.error);
