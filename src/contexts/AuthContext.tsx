import { createContext, useContext, useEffect, useState, type JSX } from "react"
import { type AuthContextType, type ILoginPayload, type IUser } from "../types/common";
import { getStore, removeFromStore, setStore } from "../services";


const AuthContext = createContext<AuthContextType>({} as AuthContextType);

export const AuthProvider = ({ children }: { children: JSX.Element }) => {

    const [user, setUser] = useState<IUser | null>(null);
    const [allUsersList, setAllUsersList] = useState<IUser[]>([])


    const login = (userData: ILoginPayload) => {
        setStore('loggedInUser', JSON.stringify(userData))
        setUser(userData)
    }

    const logOut = () => {
        removeFromStore('loggedInUser');
        setUser(null);
    }

    useEffect(() => {
        const loggedInUser: IUser | null = getStore('loggedInUser') || null;
        const allUsers: IUser[] = getStore('users') || [];

        setAllUsersList(allUsers)
        setUser(loggedInUser);
    }, [])

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logOut,
                allUsersList,
                setAllUsersList
            }}
        >
            {children}
        </AuthContext.Provider>
    )
}




export const useAuth = () => useContext(AuthContext);
