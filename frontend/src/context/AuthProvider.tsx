import { useEffect, useState } from "react";
import { AuthContext, type User } from "./AuthContext";
import { getCurrent, refresh } from "../api/api";
import { Navigate } from "react-router-dom";


export const AuthProvider = ({children}:{children : React.ReactNode}) =>{
    const [user,setUser] = useState<User|null>(null);
    const [accessToken,setAccessToken] = useState<string|null>(null);
    const [loading,setLoading] = useState(true);
    const login = (user:User, token: string) => {
        setAccessToken(token);
        setUser(user);
    }

    const logout =  () => {
        setAccessToken(null);
        setUser(null);
    }

    useEffect(()=>{
        const initializeAuth = async () =>{
            try{
                const refreshRes = await refresh();
                const newAccessToken = refreshRes.accessToken;

                setAccessToken(newAccessToken);

                const meRes = await getCurrent(newAccessToken);
                setUser(meRes.user);

                <Navigate to="/profile" replace/>
            }catch{
                console.log("Not authenticated");
            }finally{
                setLoading(false);
            }
        }

        initializeAuth();
    },[]);

    return (
    <AuthContext.Provider value={{user,accessToken,setAccessToken,loading,login,logout}}>
        {children}
    </AuthContext.Provider>);
}