import {create} from 'zustand'
import { fetchLaunchers } from '../api/launchersApi.js'
import {presist} from 'zustand/middleware'

export const useLauncherStore = create(presist((set) => ({
    launchers: null,


    getLaunchers: async ()=> {
        const data = await fetchLaunchers()
        set({
            launchers: data
        })
    }

    })),
    {
        name: "launchersStorage"
    }
    )