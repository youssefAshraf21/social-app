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




    export async function UpdateComment(
    token: string,
    postId: string,
    commentId: string,
    formData: FormData
    ) {
    const data = await axios.put(
        `${API_URL}/posts/${postId}/comments/${commentId}`,
        formData,
        {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        }
    );

    return data;
    }

    // Delete Comment
    export async function DeleteComment(
    token: string,
    postId: string,
    commentId: string
    ) {
    const data = await axios.delete(
        `${API_URL}/posts/${postId}/comments/${commentId}`,
        {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        }
    );

    return data;
    }

    // Like / Unlike Comment
    export async function LikeUnlikeComment(
    token: string,
    postId: string,
    commentId: string
    ) {
    const data = await axios.put(
        `${API_URL}/posts/${postId}/comments/${commentId}/like`,
        {},
        {
        headers: {
            Authorization: `Bearer ${token}`,
        },
        }
    );

    return data;
    }
