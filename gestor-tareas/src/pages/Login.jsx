import { useState, useContext } from "react";
import { useNavigate } from "react-router-dom";
import { UserContext } from "../context/UserContext.jsx";

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
  const [error, setError] = useState(""); // Estado para mensajes de error
    const { setUser } = useContext(UserContext);
    const navigate = useNavigate();

    const handleSubmit = (e) => {
    e.preventDefault();
    setError(""); // Limpia errores anteriores

    // Validación de credenciales
    if (username === "admin" && password === "1234") {
    const loggedUser = { name: "Administrador" };
    
    setUser(loggedUser);
      // Persistir en localStorage (lo lee el UserContext)
    localStorage.setItem("loggedUser", JSON.stringify(loggedUser));
    
    navigate("/dashboard");
    } else {
      // Usar estado para mostrar el error en la UI (no bloquea)
    setError("Credenciales incorrectas. Usuario: admin / Contraseña: 1234");
    }
    };

    return (
    // Contenedor principal para centrar y aplicar fondo ligero
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
    <div className="card shadow-lg p-4" style={{ width: '400px' }}>
        <div className="card-body">
        <h1 className="card-title text-center mb-4">Iniciar Sesión</h1>
        <form onSubmit={handleSubmit}>
            <div className="mb-3">
            <input
                type="text"
                className="form-control"
                placeholder="Usuario (admin)"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
            />
            </div>
            <div className="mb-4">
            <input
                type="password"
                className="form-control"
                placeholder="Contraseña (1234)"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
            />
            </div>
            <button type="submit" className="btn btn-primary w-100">
            Ingresar
            </button>
        </form>
          {/* Mostrar error si existe */}
        {error && <p className="mt-3 text-center text-danger small">{error}</p>}
        </div>
    </div>
    </div>
    );
}