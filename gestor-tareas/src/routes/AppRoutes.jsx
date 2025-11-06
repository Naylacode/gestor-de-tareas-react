import React, { useContext } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";

import { UserContext } from "../context/UserContext.jsx";
import Login from "../pages/Login.jsx";
import Dashboard from "../pages/Dashboard.jsx";
import TaskManager from "../pages/TaskManager.jsx";

// Componente auxiliar para proteger las rutas
const ProtectedRoute = ({ children }) => {
    const { user } = useContext(UserContext);

  // Si el usuario NO existe, lo redirige a la página de login
    if (!user) {
    return <Navigate to="/" replace />;
    }

  // Si el usuario existe, muestra el componente solicitado
    return children;
};

export default function AppRoutes() {
    return (
    <BrowserRouter>
    <Routes>
        {/* Ruta pública */}
        <Route path="/" element={<Login />} />

        {/* Rutas Protegidas */}
        <Route 
        path="/dashboard" 
        element={
            <ProtectedRoute>
            <Dashboard />
            </ProtectedRoute>
        } 
        />
        
        <Route 
        path="/tasks" 
        element={
            <ProtectedRoute>
            <TaskManager />
            </ProtectedRoute>
        } 
        />
    </Routes>
    </BrowserRouter>
    );
}
