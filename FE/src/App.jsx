import React from 'react';
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import BarraNavegacion from "./componentes/Menu/BarraNavegacion";
import PaginaInicio from "./paginas/PaginaInicio";
import PaginaSimulacion from "./paginas/PaginaSimulacion";
import 'bootstrap/dist/css/bootstrap.min.css'; 
import 'bootstrap/dist/js/bootstrap.bundle.min.js';

function App() {
  return (
    <BrowserRouter>
      <BarraNavegacion />
      <div className="main-content">
        <Routes>
            <Route path="/" element={<PaginaInicio />} />
            <Route path="/simulacion" element={<PaginaSimulacion />} />
            <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;