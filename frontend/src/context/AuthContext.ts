
import React, { createContext } from "react";

export type User = {
    id: string;
    email: string;
}

type AuthContextType = {
    user: User | null;
    accessToken: string | null;
    setAccessToken: React.Dispatch<React.SetStateAction<string | null>>;
    loading: boolean;
    login: (user:User, token:string) => void;
    logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

