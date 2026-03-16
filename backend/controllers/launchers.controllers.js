import { getLaunchers } from "../services/launchers.services.js";

export async function getAllLaunchers(req, res){
    try {
        const launchers = await getLaunchers()
        res.status(200).json(launchers)
    } catch (error) {
        res.status(500).json({error})
    }
}
export async function getLauncher(){}
export async function addLauncher(){}
export async function deleteLauncher(){}
export async function editLauncher(){}