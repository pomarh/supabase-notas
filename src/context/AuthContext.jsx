import { createContext, useEffect, useState } from "react";
import { supabase } from "@supabase/supabase-js";

export const AuthContext = createContext();

function AuthProvider({ children }) {
    const [user, setUser] = useState(null);

    useEffect(() => {
        async function verificarUser() {
            try {
                const {
                    data: { sesion },
                } = await supabase.auth.getSesion();
                setUser(sesion.user);
            } catch (error) {
                console.error(error);
            }
        }
        verificarUser();
    }, []);

    function login(email, password) {
        try {
        } catch (error) {}
    }

    function loguut() {
        setUser(null);
    }

    async function register() {
        try {
            const { data, error } = await supabase.auth.signUp({
                email: "example@email.com",
                password: "example-password",
            });
        } catch (error) {}
    }

    return (
        <>
            <AuthContext.Provider value={{ user }}>{children}</AuthContext.Provider>
        </>
    );
}
export default AuthProvider;
