"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { authService } from "../services/auth.service";

const AuthContext = createContext({});

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const router = useRouter();

  useEffect(() => {
    checkAuth();
  }, []);

  const checkAuth = async () => {
    const token = authService.getToken();
    if (token) {
      try {
        // Fetch user profile to get user ID and other details
        const response = await fetch(
          `${process.env.NEXT_PUBLIC_API_URL}/user/profile`,
          {
            headers: {
              Authorization: `Bearer ${token}`,
            },
          }
        );
        
        if (response.ok) {
          const data = await response.json();
          if (data.success) {
            setUser({ 
              token,
              id: data.data.id,
              email: data.data.email,
              first_name: data.data.first_name,
              last_name: data.data.last_name,
              ...data.data
            });
          } else {
            setUser({ token });
          }
        } else {
          setUser({ token });
        }
      } catch (error) {
        console.error('Error fetching user profile:', error);
        setUser({ token });
      }
    }
    setLoading(false);
  };

  const login = async (email, password) => {
    const response = await authService.login(email, password);
    setUser({ token: response.token });
    return response;
  };

  const register = async (email, password) => {
    const response = await authService.register(email, password);
    setUser({ token: response.token });
    return response;
  };

  const logout = () => {
    authService.logout();
    setUser(null);
    router.push("/login");
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, loading }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
