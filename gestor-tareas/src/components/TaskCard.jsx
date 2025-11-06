export default function TaskCard({ task, toggleTask, deleteTask }) {
    return (
    <li
    key={task.id}
    className={`list-group-item d-flex justify-content-between align-items-center ${task.completed ? 'list-group-item-success' : ''}`}
    >
    <span
        style={{ cursor: 'pointer' }}
        className={task.completed ? 'text-decoration-line-through text-muted' : ''}
        onClick={() => toggleTask(task.id)}
    >
        {task.text}
        </span>
    
        <div>
        {/* Botón de Completar/Deshacer */}
        <button
        className={`btn btn-sm me-2 ${task.completed ? 'btn-warning' : 'btn-outline-warning'}`}
        onClick={() => toggleTask(task.id)}
        >
        {task.completed ? 'Deshacer' : 'Completar'}
        </button>
        
        {/* Botón de Eliminar */}
        <button
        className="btn btn-sm btn-danger"
        onClick={() => deleteTask(task.id)}
        >
        Eliminar
        </button>
    </div>
    </li>
    );
}