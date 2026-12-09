import { createContext, useState } from "react"


type tokenContextType = {
    token: string | null,
    setToken: (token : string | null) => void
}


export const tokenContext = createContext<tokenContextType>({
    token: null,
    setToken: ()=> {}
})

export default function AuthContextProvider({children} : {children : React.ReactNode}) {

    const [token , setToken] = useState<string | null>(localStorage.getItem("userToken"))    
  return (
    <>
        <tokenContext.Provider value={{
            token: token,
            setToken : setToken
        }}>
            {children}
        </tokenContext.Provider>
    </>
  )
}
