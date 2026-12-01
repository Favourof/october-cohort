import { useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { useNavigate } from "react-router-dom";
import { privateInstance } from "@/lib/axios";

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);

  const navigate = useNavigate();

  const logIn = ({ user, token }) => {
    setUser(user || null);
    setToken(token || null);

    if (user || token) {
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));
    }
    setIsLoading(false);
  };

  const logOut = () => {
    setUser(null);
    setToken(null);
    localStorage.clear("token");
    localStorage.clear("user");
    navigate("/login");
  };

  const getCurrentUser = async () => {
    console.log("running......");
    try {
        const res = await privateInstance.get("auth/me")
         console.log(res.data.token, "from here.....");


            if (res) {
                // localStorage.setItem("token", response.token)
                 console.log(res.data.token, "from here.....");


            if (res) {
                // localStorage.setItem("token", response.token)
                await navigate("/")
            } navigate("/")
            }
        
    } catch (error) {
        console.log(error);
        await navigate("/login")
    }
    
  };

    useEffect(() => {
        const savedToken = localStorage.getItem("token")
        const savedUser = localStorage.getItem("user")

        try {
            if (savedToken) {
                // eslint-disable-next-line react-hooks/set-state-in-effect
                setToken(savedToken)
            }
            if (savedUser) {
                const preSavedUser = JSON.parse(savedUser)
                setUser(preSavedUser)
            }
            getCurrentUser()

        } catch (error) {
            console.log(error);

        }

        setIsLoading(false)
    }, [])




  const isAuthenticated = Boolean(token);
  const values = { token, user, isLoading, isAuthenticated, logIn, logOut };
  return <AuthContext.Provider value={values}>{children}</AuthContext.Provider>;
};
