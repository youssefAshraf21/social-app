import { useContext, useEffect } from "react";
import { useNavigate } from "react-router";
import { tokenContext } from "../context/AuthContext";

export default function AppProtectedRoutes({children} : {children : React.ReactNode}) {
  const {token} = useContext(tokenContext)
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
