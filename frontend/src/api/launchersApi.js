import api from './axios.js'

export async function fetchLaunchersApi(){
    try {
        const data = await api.get('/api/launchers')
        return data
    } catch (error) {
        throw error
    }
    
}
export async function createLaunchersApi(data){
    try {
        const res = await api.post('/api/launchers', data, {
            Headers: "Content-Type: multipart/form-data;"
    })
        return res
    } catch (error) {
        throw error
    }
    
}
