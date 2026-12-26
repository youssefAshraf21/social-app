import { createContext, useContext, useEffect, useState, type Dispatch, type ReactNode, type SetStateAction } from "react";
import { tokenContext } from "./AuthContext";
import type { User } from "../types/user";
import { getUserProfile } from "../services/user.services";

type UserContextType = {
  user: User | null;
  setUser: Dispatch<SetStateAction<User | null>>;
};

export const userContext = createContext<UserContextType>({
  user: null,
  setUser: () => {},
});

export default function UserContextProvider({ children }: { children: ReactNode }) {
  const { token } = useContext(tokenContext);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    if (!token) {
      setUser(null); // logged out
      return;
    }

    async function fetchUser() {
      try {
        const { data } = await getUserProfile(token!);
        setUser(data.data.user);
      } catch (error) {
        console.log(error);
      }
    }

    fetchUser();
  }, [token]);

  return (
    <userContext.Provider value={{ user, setUser }}>
      {children}
    </userContext.Provider>
  );
}