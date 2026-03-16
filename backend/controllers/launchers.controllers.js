import { getLaunchers, createLauncher } from "../services/launchers.services.js";

export async function getAllLaunchers(req, res){
    try {
        const launchers = await getLaunchers()
        res.status(200).json(launchers)
    } catch (error) {
        res.status(500).json({error})
    }
}
export async function getLauncher(){}

export async function addLauncher(req, res){
    console.log(req.body);
    const {city, rocketType, latitude, longitude, name} = req.body
    
    if (!city || !rocketType || !latitude || !longitude || !name){
        res.status(400).json({error: "all fields must be filled"})
    }
    try {
        const launcherCreated = await createLauncher(req.body)
        res.status(201).json({launcherCreated})
        
    } catch (error) {
        throw error
    }

    

}


export async function deleteLauncher(){}
export async function editLauncher(){}