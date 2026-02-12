import React from 'react';
import { Link } from 'react-router-dom';

const PaginaInicio = () => {
    return (
        <div className="container text-center mt-5">
            <div className="p-5 mb-4 bg-light rounded-3 shadow-sm border">
                <div className="container-fluid py-5">
                    <h1 className="display-5 fw-bold text-success">Cátedra de Simulación</h1>
                    <p className="col-md-8 fs-4 mx-auto text-secondary">
                        TP Final: Ejercicio Vendedor de Diarios (#137)
                    </p>
                    <p className="mb-4">
                        Montecarlo para comparar políticas de Inventario 
                    </p>
                    <Link to="/simulacion" className="btn btn-success btn-lg px-4 gap-3">
                        Ir a la Simulación
                    </Link>
                </div>
            </div>
            
            <div className="row mt-5">
                <div className="col-md-6 mx-auto">
                    <div className="card">
                        <div className="card-header bg-dark text-white">
                            Elaborado por:
                        </div>
                        <ul className="list-group list-group-flush">
                            <li className="list-group-item">Romero Moreno, Oscar Alfonso (96454)</li>
                        </ul>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default PaginaInicio;