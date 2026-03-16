import {create} from 'zustand'
import { fetchLaunchersApi, createLaunchersApi} from '../api/launchersApi.js'

export const useLauncherStore = create((set) => ({
    launchers: null,

    getLaunchers: async ()=> {
        const data = await fetchLaunchersApi()
        console.log(data.data);
        localStorage.setItem("launchers", data.data)
        set({
            launchers: data.data
        })
    },
    

    createLauncher: async (data)=> {
        const created = await createLaunchersApi(data)
    }

    }))
   