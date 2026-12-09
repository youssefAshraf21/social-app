import axios from "axios";

export async function FollowSugssesion(token: string) {
    const data = await axios.get("https://route-posts.routemisr.com/users/suggestions?limit=5",
        {
            headers: {
        Authorization: `Bearer ${token}`
        }
    }
    )
    return data
}   