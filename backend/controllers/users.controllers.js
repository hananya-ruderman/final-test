import { createNewUser, deleteOneUser, userLogin } from "../services/users.services.js"

export async function createUser(req, res){
    const {username, password, email, user_type} = req.body

    if (!username || !password || !email || !user_type){
        return res.status(400).json({error: "all fields must be filled"})
    }
    try {
        const result = await createNewUser(req.body)
        res.status(201).json(result)
    } catch (error) {
        if (error.includes("exist")) return res.status(409).json({error, error: "user already exist"})
        res.status(500).send("server error")
    }
}


export async function updateUser(){}
export async function deleteUser(req, res){
    const {id} = req.params
    if (!id){
        return res.status(400).json({error: "all fields must be filled"})

    }
    try {
        const deleted = await deleteOneUser(id)
        res.status(204).json({deleted})
    } catch (error) {
        throw error
    }
}

export async function loginUser(req, res){
    const {username, password} = req.body
    if (!username || !password){
        return res.status(400).json({error: "all fields must be filled"})
    }

    try {
        const result = await userLogin(req.body)   
        res.cookie("currentUser", result.token, {httpOnly: true})
        return res.status(200).json({user: result.user})
    } catch (err) {
        res.status(500).send("server error")
    }
}
export async function getUser(){}



    