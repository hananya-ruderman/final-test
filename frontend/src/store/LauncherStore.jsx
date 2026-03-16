import {create} from 'zustand'
import { fetchLaunchersApi, createLaunchersApi} from '../api/launchersApi.js'

export const useLauncherStore = create((set) => ({
    launchers: null,
    allLaunchers: null,

    getLaunchers: async ()=> {
        const data = await fetchLaunchersApi()
        localStorage.setItem("launchers", data)
        set({
            allLaunchers: data.data,
            launchers: data.data
        })
    },



    createLauncher: async (data)=> {
        const created = await createLaunchersApi(data)
    }

    }))
   