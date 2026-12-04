import axios from "axios";
import type { loginSchemaType, registerSchemaType } from "../schemas/auth.schema";

export async function registerUser(formData : registerSchemaType) {
    const data = await axios.post("https://route-posts.routemisr.com/users/signup",
        formData
    )
    return data
}
export async function loginUser(formData : loginSchemaType) {
    const data = await axios.post("https://route-posts.routemisr.com/users/signin",
        formData
    )
    return data
}