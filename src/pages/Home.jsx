import React from "react";
import { Link } from "react-router-dom";
import "../css/Home.css";

export default function Home() {
    return (
        <div className="home-container">
            <h2 className="home-title">Bienvenido al Sistema</h2>

            <div className="home-buttons">
                <Link to="/categoria">
                    <button className="home-btn">Categoría</button>
                </Link>

                <Link to="/producto">
                    <button className="home-btn">Producto</button>
                </Link>
            </div>
        </div>
    );
}
