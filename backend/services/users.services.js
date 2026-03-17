import { createUserDB, deleteUserDB, getUserDB, updateUserDB } from "../dataAccess/users.dal.js"
import jwt from 'jsonwebtoken'

export async function createNewUser(data){
    const user = {
        username :data.username,
        password: data.password,
        email: data.email,
        user_type: data.user_type,
        last_login: null
    }

    try {
        const result = await createUserDB(user)
        return result
    } catch (error) {
        throw error
    }
}
export async function updateOneUser(){}
export async function deleteOneUser(data){
    try {
        const user = await deleteUserDB(data)
        return user
    } catch (error) {
        throw error
    }

}
export async function userLogin(userData){
    try {
        const user = await getUserDB(userData)
        if (!user){
            throw new Error("user not found in db")
        }
        const currentUser = await updateUserDB({password: user.password, last_login: new Date()})
        const token  = jwt.sign(
            {username: user.username,
             user_type: user.user_type,
             password: user.password,
             email: user.email }, 
             process.env.JWT_SECRET,
             {expiresIn: "6h"}
        )

        return {user, token}
        
    } catch (error) {
        throw error
    }
}
export async function getCurrentUser(){
    
}

