import { useState } from "react";
import "../css/Producto.css";

export default function Producto() {
    const [form, setForm] = useState({
        nombre: "",
        marca: "",
        modelo: "",
        categoria: "",
        descripcion: "",
        precio_compra: "",
        precio_venta: "",
        stock_actual: "",
        stock_minimo: ""
    });

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = (e) => {
        e.preventDefault();
        alert("Producto registrado (demo)");
    };

    return (
        <div className="producto-container">
            <form className="producto-card" onSubmit={handleSubmit}>
                <h2>Registro de Producto</h2>

                <div className="form-grid">
                    <div className="form-group">
                        <label>Nombre</label>
                        <input name="nombre" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Marca</label>
                        <input name="marca" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Modelo</label>
                        <input name="modelo" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Categoría</label>
                        <input name="categoria" onChange={handleChange} required />
                    </div>

                    <div className="form-group form-full">
                        <label>Descripción</label>
                        <input name="descripcion" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Precio Compra</label>
                        <input name="precio_compra" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Precio Venta</label>
                        <input name="precio_venta" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Stock Actual</label>
                        <input name="stock_actual" onChange={handleChange} required />
                    </div>

                    <div className="form-group">
                        <label>Stock Mínimo</label>
                        <input name="stock_minimo" onChange={handleChange} required />
                    </div>
                </div>

                <button className="btn-guardar">Guardar Producto</button>
            </form>
        </div>
    );
}
