    import axios from "axios";

    const API_URL = import.meta.env.VITE_API_BASE_URL;

    export async function GetNatification(
    token: string,
    unread: boolean
    ) {
    return await axios.get(`${API_URL}/notifications`, {
        params: {
        unread,
        page: 1,
        limit: 10,
        },
        headers: {
        Authorization: `Bearer ${token}`,
        },
    });
    }
    export async function MarkAllAsRead(
    token: string,
    ) {
    return await axios.patch(
        `${API_URL}/notifications/read-all`,
        {},
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );
    }

    
    export async function GetUnReadCount(
    token: string,
    ) {
    return await axios.get(`${API_URL}/notifications/unread-count`, {
        headers: {
        Authorization: `Bearer ${token}`,
        },
    });
    }

