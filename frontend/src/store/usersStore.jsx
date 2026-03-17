import {create} from 'zustand'
import { fetchUserApi, createUserApi, loginUserApi} from '../api/usersApi.js'

export const useUsersStore = create((set) => ({
    users: null,
    user: null,

    getUsers: async ()=> {
        const data = await fetchUserApi()
        localStorage.setItem("users", data.data)
        set({
            users: data.data
        })
    },
    
    userLogin: async (data)=> {
        const user = await loginUserApi(data)
        localStorage.setItem("user", data.data)
        set({
            user: data.data
        })
    },

    

    createUser: async (data)=> {
        const created = await createUserApi(data)
        console.log(created);
    }

    }))
   