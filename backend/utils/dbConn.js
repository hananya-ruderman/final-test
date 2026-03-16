import {MongoClient } from 'mongodb'

let db;

export async function connectToDB(){
    const client = new MongoClient(process.env.MONGO_URI)
    await client.connect()
    db = client.db()
}

export function getDB(){
    if (!db) throw new Error("db is not connected")
    return db
}