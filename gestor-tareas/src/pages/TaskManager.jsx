import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// Importamos los componentes modulares
import TaskCard from '../components/TaskCard.jsx';
import TaskForm from '../components/TaskForm.jsx';
import TaskFilter from '../components/TaskFilter.jsx';

export default function TaskManager() {
  // 1. Hook useState: Inicializa las tareas desde localStorage (Persistencia)
    const [tasks, setTasks] = useState(() => {
    const savedTasks = localStorage.getItem('tasks');
    return savedTasks ? JSON.parse(savedTasks) : [];
    });

  // 2. Hook useState: Para el texto de filtrado
    const [filterText, setFilterText] = useState('');
    const navigate = useNavigate();

  // 3. Hook useEffect: Persiste las tareas en localStorage cada vez que 'tasks' cambia
    useEffect(() => {
    localStorage.setItem('tasks', JSON.stringify(tasks));
    }, [tasks]);

  // --- Lógica de Tareas ---

    const addTask = (text) => {
    const newTask = {
    id: Date.now(),
    text: text,
      completed: false, // Usamos 'completed' para ser consistente
    };
    setTasks([...tasks, newTask]);
    };

    const toggleTask = (id) => {
    setTasks(tasks.map(task =>
    task.id === id ? { ...task, completed: !task.completed } : task
    ));
    };

    const deleteTask = (id) => {
    setTasks(tasks.filter(task => task.id !== id));
    };

  // --- Lógica de Filtrado (Implementación obligatoria del requisito de filtro) ---

  // Filtramos las tareas basado en el 'filterText'
    const filteredTasks = tasks.filter(task => 
    task.text.toLowerCase().includes(filterText.toLowerCase())
    );

    return (
    // Contenedor principal con diseño Bootstrap
    <div className="container mt-5">
    <div className="d-flex justify-content-between align-items-center mb-4">
        <h1 className="text-primary">Gestor de Tareas</h1>
        <button className="btn btn-secondary" onClick={() => navigate('/dashboard')}>
        Volver al Dashboard
        </button>
    </div>

    <div className="card shadow-lg">
        <div className="card-body">
          {/* Componente TaskForm */}
        <h5 className="card-title mb-3">Agregar Nueva Tarea</h5>
        <TaskForm addTask={addTask} />

          {/* Componente TaskFilter */}
        <h5 className="card-title mt-4 mb-3">Filtrar Tareas</h5>
          {/* setFilterText se pasa directamente al componente TaskFilter */}
        <TaskFilter setFilter={setFilterText} />

          {/* Lista de Tareas */}
        <h5 className="mb-3">Lista de Tareas ({tasks.length})</h5>
        
          {/* Mensajes condicionales */}
        {tasks.length === 0 ? (
            <p className="text-center text-muted">No hay tareas pendientes. ¡Hora de relajarse!</p>
        ) : filteredTasks.length === 0 ? (
            <p className="text-center text-muted">No se encontraron tareas con ese filtro.</p>
        ) : (
            <ul className="list-group">
              {/* Mapeamos y usamos TaskCard, con las tareas filtradas */}
            {filteredTasks.map(task => (
                <TaskCard 
                key={task.id} 
                task={task} 
                toggleTask={toggleTask} 
                deleteTask={deleteTask}
                />
            ))}
            </ul>
        )}
        </div>
    </div>
    </div>
    );
}