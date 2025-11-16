import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState({
    user: null,
    token: null,
  });

  // signin function (CALLS BACKEND)
  const signin = async (email, password) => {
    const res = await fetch("http://localhost:3000/auth/signin", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    const data = await res.json();

    if (data.token) {
      setAuth({
        user: data.user,       
        token: data.token,
      });
    }

    return data;
  };

  const signout = () => {
    setAuth({ user: null, token: null });
  };

  // EASY ADMIN CHECK
  const isAdmin = auth.user?.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user: auth.user,
        token: auth.token,
        signin,
        signout,
        isAdmin,   
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
