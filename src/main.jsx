import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import Login from "./pages/Login.jsx";
import Home from "./pages/Home.jsx";
import Producto from "./pages/Producto.jsx";

ReactDOM.createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Routes>
      {/* Login es la primera pantalla */}
      <Route path="/" element={<Login />} />

      {/* Páginas internas */}
      <Route path="/home" element={<Home />} />
      <Route path="/producto" element={<Producto />} />
    </Routes>
  </BrowserRouter>
);
