import React from 'react';

export default function TaskFilter({ setFilter }) {
    return (
    <input
    type="text"
    placeholder="Filtrar tareas por nombre..."
    onChange={(e) => setFilter(e.target.value)}
    className="form-control mb-4"
    />
    );
}