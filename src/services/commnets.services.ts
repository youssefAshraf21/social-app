import axios from "axios"

export async function getCommentPost(token: string, postId : string) {
    const data = await axios.get(`https://route-posts.routemisr.com/posts/${postId}/comments?page=1&limit=10`,
        {
            headers: {
        Authorization: `Bearer ${token}`
        }
    }
    )
    return data
}  