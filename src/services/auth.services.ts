import axios from "axios";
import type { loginSchemaType, registerSchemaType } from "../schemas/auth.schema";
const API_URL = import.meta.env.VITE_API_BASE_URL

export async function registerUser(formData : registerSchemaType) {
    const data = await axios.post(`${API_URL}/users/signup`,
        formData
    )
    return data
}
export async function loginUser(formData : loginSchemaType) {
    const data = await axios.post(`${API_URL}/users/signin`,
        formData
    )
    return data
}


export async function ChangePassword(
    token: string,
    password: string,
    newPassword: string
) {
    const { data } = await axios.patch(
        `${API_URL}/users/change-password`,
        {
            password: password,
            newPassword: newPassword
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