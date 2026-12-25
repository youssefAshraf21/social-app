import axios from "axios"
const API_URL = import.meta.env.VITE_API_BASE_URL


export async function GetNatification(token: string) {
    const data = await axios.get(`${API_URL}/notifications?unread=true&page=1&limit=10`,
        {
            headers: {
        Authorization: `Bearer ${token}`
        }
    }
    )
    return data
}  
