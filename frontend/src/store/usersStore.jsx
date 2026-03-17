import {create} from 'zustand'
import { fetchUserApi, createUserApi, loginUserApi, deleteUserApi} from '../api/usersApi.js'

export const useUsersStore = create((set) => ({
    users: null,
    currentUser: null,
    eventAccur: false,

    getUsers: async ()=> {
        const data = await fetchUserApi()
        localStorage.setItem("users", data.data)
        set({
            users: data.data
        })
    },

    getCurrentUser: ()=>{
        const user = localStorage.getItem("user")
        const userObj = JSON.parse(user)
        return userObj


    },
    
    userLogin: async (data)=> {
        const user = await loginUserApi(data)
        localStorage.setItem("user", JSON.stringify(user.data.user))
        set({
            currentUser: user.data.user
        })
    },
    
    logOut: ()=> {
        const user = localStorage.removeItem("user")
        set({
            currentUser: null
        })
    },

    

    createUser: async (data)=> {
        const created = await createUserApi(data)
    },
    deleteUser: async (data)=> {
        const created = await deleteUserApi(data)
        set({
            eventAccur: false
        })
    }

    }))
   