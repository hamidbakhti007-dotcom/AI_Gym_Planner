import type { AuthUIContextType } from "@neondatabase/neon-js/auth/react";
import { createContext } from "react";

interface AuthContextType{
 user:
}

const AuthContext = createContext<AuthUIContextType | null >(null)