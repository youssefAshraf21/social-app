import axios from "axios";
const API_URL = import.meta.env.VITE_API_BASE_URL

export async function GetAllPost(
    token: string,
    page: number,
    limit: number
) {
    const data = await axios.get(`${API_URL}/posts`, {
        headers: {
            Authorization: `Bearer ${token}`
        },
        params: {
            page: page,
            limit: limit
        }
    });

    return data;
}
export async function GetSinglePost(token: string, postId : string) {
    const data = await axios.get(`${API_URL}/posts/${postId}`,
        {
            headers: {
        Authorization: `Bearer ${token}`
        }
    }
    )
    return data
}  
export async function GetUserPosts(
    token: string,
    userId: string,
    page: number,
    limit: number
) {
    const data = await axios.get(`${API_URL}/users/${userId}/posts`, {
        headers: {
            Authorization: `Bearer ${token}`
        },
        params: {
            page: page,
            limit: limit
        }
    });

    return data;
}

export async function LikeAndUnlikePost(token: string, postId: string) {
    const { data } = await axios.put(
        `${API_URL}/posts/${postId}/like`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return data;
}


export async function CreateNewPost(token: string, formData: FormData) {
    const { data } = await axios.post(
        `${API_URL}/posts`,
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return data;
}
export async function UpdatePost(token: string, postId : string,formData: FormData) {
    const { data } = await axios.put(
        `${API_URL}/posts/${postId}`,
        formData,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return data;
}
export async function DeletePost(token: string, postId : string) {
    const { data } = await axios.delete(
        `${API_URL}/posts/${postId}`,
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return data;
}

export async function SavePost(token: string, postId: string) {
    const { data } = await axios.put(
        `${API_URL}/posts/${postId}/bookmark`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return data;
}


export async function GetSavedPosts(
    token: string,
    page: number,
    limit: number
) {
    const { data } = await axios.get(
        `${API_URL}/users/bookmarks`,
        {
            params: {
                page,
                limit
            },
            headers: {
                Authorization: `Bearer ${token}`
            }
        }
    );

    return data;
}


export async function SharePost(
    token: string,
    postId: string,
    body: string
) {
    const { data } = await axios.post(
        `${API_URL}/posts/${postId}/share`,
        {
            body: body
        },
        {
            headers: {
                Authorization: `Bearer ${token}`,
                "Content-Type": "application/json"
            }
        }
    );

    return data;
}



export async function GetFollowingFeed(
    token: string,
    page: number,
    limit: number
) {
    const { data } = await axios.get(`${API_URL}/posts/feed`, {
        params: {
            only: "following",
            page,
            limit
        },
        headers: {
            Authorization: `Bearer ${token}`
        }
    });

    return data;
}