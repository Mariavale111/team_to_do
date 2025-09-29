import { createContext, useState, useEffect } from "react";
import { toast } from "react-toastify";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const stored = localStorage.getItem("user");
    if (stored) setUser(stored);
  }, []);

  const login = (username) => {
    setUser(username);
    localStorage.setItem("user", username);
    toast.success(`Bienvenida ${username}!`);
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
    toast.info("Sesión cerrada");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
