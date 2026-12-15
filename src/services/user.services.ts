import axios from "axios"
const API_URL = import.meta.env.VITE_API_BASE_URL

export async function getUserProfile(token: string) {
    const data = await axios.get(`${API_URL}/users/profile-data`,
        {
            headers: {
        Authorization: `Bearer ${token}`
        }
    }
    )
    return data
}  