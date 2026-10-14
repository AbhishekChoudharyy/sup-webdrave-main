import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "";

interface MongooseCache {
    conn: typeof mongoose | null;
    promise: Promise<typeof mongoose> | null;
}

declare global {
    // eslint-disable-next-line no-var
    var mongooseCache: MongooseCache;
}

const cache: MongooseCache = global.mongooseCache ?? { conn: null, promise: null };
global.mongooseCache = cache;

export async function connectDB(): Promise<typeof mongoose | null> {
    if (!MONGODB_URI) {
        return null;
    }

    if (cache.conn) return cache.conn;

    try {
        if (!cache.promise) {
            cache.promise = mongoose.connect(MONGODB_URI, { bufferCommands: false });
        }
        cache.conn = await cache.promise;
        return cache.conn;
    } catch {
        cache.promise = null;
        return null;
    }
}
