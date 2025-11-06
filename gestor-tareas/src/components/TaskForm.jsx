import React, { useState } from "react";

export default function TaskForm({ addTask }) {
    const [title, setTitle] = useState("");

    const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    addTask(title);
    setTitle("");
    };

    return (
    <form onSubmit={handleSubmit} className="mb-4">
    <div className="input-group">
        <input
        type="text"
        className="form-control"
        placeholder="Escribe una nueva tarea..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        />
        <button className="btn btn-success" type="submit">
        Agregar Tarea
        </button>
    </div>
    </form>
    );
}