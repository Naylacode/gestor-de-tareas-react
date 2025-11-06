import { createContext, useState, useEffect } from "react";

export const UserContext = createContext();

export const UserProvider = ({ children }) => {
    const [user, setUser] = useState(null);

  // 1. Cargar la sesión desde localStorage al montar el componente (Persistencia)
    useEffect(() => {
    try {
    const storedUser = localStorage.getItem("loggedUser");
    if (storedUser) {
        // Parsear la información si existe y establecerla
        setUser(JSON.parse(storedUser));
    }
    } catch (error) {
    console.error("Error loading user from localStorage:", error);
    localStorage.removeItem("loggedUser");
    }
    }, []);

  // Función para cerrar sesión
    const logout = () => {
    setUser(null); // Borra el estado de React
    localStorage.removeItem("loggedUser"); // Elimina la sesión persistente
    };

    return (
    <UserContext.Provider value={{ user, setUser, logout }}>
    {children}
    </UserContext.Provider>
    );
};

