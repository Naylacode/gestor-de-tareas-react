import { useContext } from "react";
import { useNavigate } from "react-router-dom";

import { UserContext } from "../context/UserContext.jsx"; 

export default function Dashboard() {
    const navigate = useNavigate();
  // Obtener el usuario y la función logout del contexto
    const { user, logout } = useContext(UserContext);

    const handleLogout = () => {
    logout(); // Ejecuta la función logout
    navigate("/"); // Redirige al login
    };

    return (
    // Contenedor principal para centrar (igual que Login y TaskManager)
    <div className="container mt-5">
    <div className="row justify-content-center">
        <div className="col-md-8 col-lg-6">
        
        <div className="card shadow-lg text-center">
            <div className="card-body p-5">

            <h1 className="card-title text-primary">Panel Principal</h1>
            
              {/* Muestra el nombre del usuario */}
            {user && <p className="lead fs-4 my-4">Bienvenido, {user.name}.</p>}
            
            <p className="mb-4">Desde aquí puedes gestionar tus tareas o cerrar tu sesión.</p>
            
              {/* Botones con clases de Bootstrap */}
            <div className="d-grid gap-2 d-md-flex justify-content-center">
                <button 
                className="btn btn-primary btn-lg px-4" 
                onClick={() => navigate("/tasks")}
                >
                Ir al Gestor de Tareas
                </button>
                
                <button 
                className="btn btn-danger btn-lg px-4" 
                onClick={handleLogout}
                >
                Cerrar Sesión
                </button>
            </div>

            </div>
        </div>

        </div>
    </div>
    </div>
    );
}