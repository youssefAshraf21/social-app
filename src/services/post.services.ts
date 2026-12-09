import axios from "axios";

export async function GetAllPost(token: string) {
    const data = await axios.get("https://route-posts.routemisr.com/posts",
        {
            headers: {
        Authorization: `Bearer ${token}`
        }
    }
    )
    return data
}   