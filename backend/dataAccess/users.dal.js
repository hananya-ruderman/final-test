import { getDB } from "../utils/dbConn.js";
import { ObjectId } from "mongodb";


export async function createUserDB(user){
    const db = getDB()
    const collection = db.collection('users')
    const result = await collection.insertOne(user)
    return result.insertedId
}
export async function updateUserDB(data){
    const {password, last_login} = data
    const db = getDB()
    const collection = db.collection('users')
    const user = await collection.updateOne({password}, {$set: {last_login}})
    return user
}
export async function deleteUserDB(id){
    const db = getDB()
    const collection = db.collection('users')
    const user = await collection.deleteOne({_id: new ObjectId(id)})
    return user
}
export async function loginUserDB(){}

export async function getUserDB(filter){
    const db = getDB()
    const collection = db.collection('users')
    const user = await collection.findOne(filter)
    return user
}


