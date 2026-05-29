import mongoose from 'mongoose';

const MONGODB_URI = process.env.MONGODB_URI;

if(!MONGODB_URI){
    throw new Error("Missing MongoDB URI");
}

/**
 * cache is used bcoz in development mode, Next.js hot reloads the server on every change, 
 * which can lead to multiple connections being created. By caching the connection, we can 
 * reuse it across hot reloads and avoid creating multiple connections to the database.
 */
let cached = global.mongoose; // here mongoose is a custom property of global object to store the connection and promise. this can be any name like global.db or global.mongo etc. we are using global.mongoose to avoid confusion with the mongoose library itself.
if(!cached){
    cached = global.mongoose = {
        conn: null,
        promise: null
    }
}

export const connectDB = async () =>{
    // if connection is there then reuse it
    if(cached.conn){
        return cached.conn;
    }

    // if there is no connection then create a new one and store the promise in cache
    // stops multiple connections being created in development mode due to hot reloads
    if(!cached.promise){
        cached.promise = mongoose.connect(MONGODB_URI);
    }
    // wait for the promise to resolve and store the connection in cache
    cached.conn = await cached.promise;

    return cached.conn;
}
