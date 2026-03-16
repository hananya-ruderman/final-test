import { getLaunchersFromDB } from "../dataAccess/launchers.dal.js";

export async function getLaunchers(){
    try {
        const launchers = await getLaunchersFromDB()
        return launchers
    } catch (error) {
        throw error
    }
}
export async function getOneLauncher(){}
export async function createLauncher(){}
export async function delLauncher(){}
export async function updateLauncher(){}