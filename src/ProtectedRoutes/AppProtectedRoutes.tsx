import { useEffect, useState, type ReactNode } from "react";
import { useNavigate } from "react-router";

export default function AppProtectedRoutes({children} : {children : ReactNode}) {

    const [token , setToken] = useState<string | null>(localStorage.getItem("userToken"))
    const navigate = useNavigate()


    useEffect(()=>{
        if(!token){
            navigate("/auth/login")
        }else {
            navigate("/home")
        }
    },[])
  return (
    <>
      {children}
    </>
  )
}
