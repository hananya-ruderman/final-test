import { getDB } from "../utils/dbConn.js";
import { ObjectId } from "mongodb";

export async function getLaunchersFromDB(){
    const db = getDB()
    const collection = db.collection('launchers')
    const result = await collection.find().toArray()
    return result
}