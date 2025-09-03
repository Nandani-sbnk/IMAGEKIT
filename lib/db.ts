import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI!

if(!MONGODB_URI){
    throw new Error("Please define the MONGODB_URI environment variable inside .env.local")
}

let cached = global.mongoose

//if the cached connection is not available then create a new connection and create null promise and conn...
if(!cached){
    cached = global.mongoose = { conn: null, promise: null }
}

export async function connectToDB(){
    if(cached.conn){
        return cached.conn
    }
//if the promise is not available then create a new promise to connect to the database
    if(!cached.promise){
        const opts = {
            bufferCommands: true,
            maxPoolSize: 10,
        }
        mongoose.connect(MONGODB_URI,opts).then(()=> mongoose.connection)
}

     try{
        cached.conn = await cached.promise
     }catch(err){
        cached.promise = null
        throw err
     }
}