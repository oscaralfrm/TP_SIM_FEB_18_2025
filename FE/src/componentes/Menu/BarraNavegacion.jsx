import React from 'react';
import { Link, NavLink } from 'react-router-dom';

const BarraNavegacion = () => {
    return (
        <nav className="navbar navbar-expand-lg navbar-dark bg-success mb-4 shadow-sm">
            <div className="container">
                <Link className="navbar-brand fw-bold" to="/">
                    TP Simulación
                </Link>
                <button 
                    className="navbar-toggler" 
                    type="button" 
                    data-bs-toggle="collapse" 
                    data-bs-target="#menuNavegacion"
                >
                    <span className="navbar-toggler-icon"></span>
                </button>
                <div className="collapse navbar-collapse" id="menuNavegacion">
                    <ul className="navbar-nav ms-auto">
                        <li className="nav-item">
                            <NavLink 
                                className={({ isActive }) => "nav-link" + (isActive ? " active fw-bold" : "")} 
                                to="/"
                            >
                                Inicio
                            </NavLink>
                        </li>
                        <li className="nav-item">
                            <NavLink 
                                className={({ isActive }) => "nav-link" + (isActive ? " active fw-bold" : "")} 
                                to="/simulacion"
                            >
                                Simulación
                            </NavLink>
                        </li>
                    </ul>
                </div>
            </div>
        </nav>
    );
};

export default BarraNavegacion;