import { createLauncherInDB, getLaunchersFromDB } from "../dataAccess/launchers.dal.js";

export async function getLaunchers(){
    try {
        const launchers = await getLaunchersFromDB()
        return launchers
    } catch (error) {
        throw error
    }
}
export async function getOneLauncher(){}

export async function createLauncher(data){
    console.log(data);
    try {
        const launcherCreated = await createLauncherInDB(data)
        return launcherCreated
    } catch (error) {
        throw error
    }
}
export async function delLauncher(){}
export async function updateLauncher(){}