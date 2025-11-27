import React, { useState } from "react";
import "../css/Login.css"; // Reutilizamos el mismo estilo moderno

export default function Categoria() {
    const [nombre, setNombre] = useState("");
    const [descripcion, setDescripcion] = useState("");

    const handleGuardar = (e) => {
        e.preventDefault();
        if (nombre.trim() === "") {
            alert("Por favor ingresa un nombre de categoría");
            return;
        }
        alert(`Categoría guardada:\nNombre: ${nombre}\nDescripción: ${descripcion}`);
        setNombre("");
        setDescripcion("");
    };

    return (<div className="login-container"> <form className="login-card" onSubmit={handleGuardar}> <h2 className="login-title">Registrar Categoría</h2>

        ```
        <div className="input-group">
            <label style={{ color: "#e7e7e7", display: "block", marginBottom: "5px" }}>Nombre</label>
            <input
                type="text"
                className="login-input"
                placeholder="Ingrese nombre de categoría"
                value={nombre}
                onChange={(e) => setNombre(e.target.value)}
                required
            />
        </div>

        <div className="input-group">
            <label style={{ color: "#e7e7e7", display: "block", marginBottom: "5px" }}>Descripción</label>
            <textarea
                className="login-input"
                placeholder="Ingrese descripción"
                value={descripcion}
                onChange={(e) => setDescripcion(e.target.value)}
                rows={4}
            />
        </div>

        <button type="submit" className="login-button">Guardar</button>
    </form>
    </div>

    );
}
