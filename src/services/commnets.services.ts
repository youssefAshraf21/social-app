import axios from "axios"
const API_URL = import.meta.env.VITE_API_BASE_URL

export async function getCommentPost(token: string, postId : string) {
    const data = await axios.get(`${API_URL}/posts/${postId}/comments?page=1&limit=10`,
        {
            headers: {
        Authorization: `Bearer ${token}`
        }
    }
    )
    return data
}  
export async function createComment(token: string, postId : string , formData:FormData) {
    const data = await axios.post(`${API_URL}/posts/${postId}/comments`,formData,
        {
            headers: {
        Authorization: `Bearer ${token}`
        }
    }
    )
    return data
}  

