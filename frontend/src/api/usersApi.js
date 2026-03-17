import api from './axios.js'

export async function fetchUserApi(){
    try {
        const data = await api.get('/api/auth/getUser')
        return data
    } catch (error) {
        throw error
    }
    
}
export async function createUserApi(data){
    try {

        const res = await api.post('/api/auth/register/create', data)
        return res
    } catch (error) {
        throw error
    }
    
}
export async function deleteUserApi(data){
    try {

        const res = await api.delete(`/api/auth/register/delete/${data}`, data)
        return res
    } catch (error) {
        throw error
    }
    
}
export async function loginUserApi(data){
    try {

        const res = await api.post('/api/auth/login', data)
        return res
    } catch (error) {
        throw error
    }
    
}
