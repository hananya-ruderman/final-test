import {create} from 'zustand'
import { fetchLaunchersApi, createLaunchersApi} from '../api/launchersApi.js'

export const useLauncherStore = create((set) => ({
    launchers: null,


    getLaunchers: async ()=> {
        const data = await fetchLaunchersApi()
        set({
            launchers: data
        })
    },

    createLauncher: async (data)=> {
        const created = await createLaunchersApi(data)
    }

    }))
   