import axios from "axios";
const API_URL = import.meta.env.VITE_API_BASE_URL

export async function FollowSugssesion(token: string) {
    const data = await axios.get(`${API_URL}/users/suggestions?limit=50`,
        {
            headers: {
        Authorization: `Bearer ${token}`
        }
    }
    )
    return data
}   