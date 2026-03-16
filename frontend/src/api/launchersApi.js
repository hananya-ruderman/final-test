import api from './axios.js'

export async function fetchLaunchers(){
    try {
        const data = await api.get('/api/launchers')
        return data
    } catch (error) {
        throw error
    }
    
}
