import React, { useState } from 'react';
import FormularioSimulacion from '../componentes/Simulacion/FormularioSimulacion';
import TablaResultados from '../componentes/Simulacion/TablaResultados';
import apiSimulacion from '../servicios/apiSimulacion';

const PaginaSimulacion = () => {
    const [resultadosBackend, setResultadosBackend] = useState(null);
    const [cargando, setCargando] = useState(false);
    const [pestaniaActiva, setPestaniaActiva] = useState('politica_a');
    const [mensajeError, setMensajeError] = useState("");

    const nombresAmigables = {
        'politica_a': 'Política A',
        'politica_b': 'Política B',
        'politica_c': 'Política C'
    };

    const manejarSimulacion = async (datosFormulario) => {
        setCargando(true);
        setResultadosBackend(null);
        setMensajeError("");

        try {
            const respuesta = await apiSimulacion.realizarSimulacion(datosFormulario);
            
            if (respuesta.exito) {
                setResultadosBackend(respuesta.datos);
                
                if (respuesta.datos.resultados) {
                    const primeraPoliticaDisponible = Object.keys(respuesta.datos.resultados)[0];
                    if (primeraPoliticaDisponible) {
                        setPestaniaActiva(primeraPoliticaDisponible);
                    }
                }
            } else {
                setMensajeError("El servidor devolvió un error de validación.");
            }
            
        } catch (error) {
            console.log(error);
            setMensajeError("No se pudo conectar con el servidor Flask.");
        } finally {
            setCargando(false);
        }
    };

    const limpiarResultados = () => {
        setResultadosBackend(null);
        setMensajeError("");
        setPestaniaActiva('politica_a');
    };

    return (
        <div className="container mt-4 mb-5">
            <h2 className="text-center mb-4 pb-2 border-bottom">Trabajo Práctico: Montecarlo</h2>
            
            <div className="row justify-content-center">
                <div className="col-12">
                    <FormularioSimulacion 
                        procesarSimulacion={manejarSimulacion} 
                        alLimpiar={limpiarResultados}
                    />
                </div>
            </div>

            <div className="my-4"></div>

            {mensajeError && (
                <div className="alert alert-danger text-center">
                    {mensajeError}
                </div>
            )}

            {cargando && (
                <div className="text-center py-5">
                    <div className="spinner-border text-primary" role="status"></div>
                    <p className="mt-2 text-muted">Procesando simulación...</p>
                </div>
            )}

            {resultadosBackend && !cargando && (
                <div>
                    
                    <div className="card text-white bg-success mb-4 shadow">
                        <div className="card-body text-center">
                            <h3>Mejor Estrategia: {resultadosBackend.mejor_politica}</h3>
                            <p>Tiempo de cálculo: {resultadosBackend.tiempo_ejecucion} segundos</p>
                        </div>
                    </div>

                    <div className="card shadow">
                        <div className="card-header bg-light">
                            <ul className="nav nav-tabs card-header-tabs">
                                {resultadosBackend.resultados && Object.keys(resultadosBackend.resultados).map((llave) => (
                                    <li className="nav-item" key={llave}>
                                        <button
                                            className={`nav-link ${pestaniaActiva === llave ? 'active fw-bold' : 'text-secondary'}`}
                                            onClick={() => setPestaniaActiva(llave)}
                                        >
                                            {nombresAmigables[llave] || llave}
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                        
                        <div className="card-body">
                            {resultadosBackend.resultados && resultadosBackend.resultados[pestaniaActiva] ? (
                                <div>
                                    <div className="alert alert-info d-flex justify-content-between align-items-center">
                                        <span>
                                            <strong>Resumen:</strong> 
                                            Promedio: ${resultadosBackend.resultados[pestaniaActiva].ganancia_promedio} | 
                                            Max: ${resultadosBackend.resultados[pestaniaActiva].ganancia_maxima} | 
                                            Min: ${resultadosBackend.resultados[pestaniaActiva].ganancia_minima}
                                        </span>
                                        <span className="fs-5 badge bg-dark">
                                            Total: ${resultadosBackend.resultados[pestaniaActiva].ganancia_total}
                                        </span>
                                    </div>
                                    
                                    <TablaResultados listaVectores={resultadosBackend.resultados[pestaniaActiva].vectores_estado} />
                                </div>
                            ) : (
                                <p className="text-center p-3">Seleccione una política para ver los resultados.</p>
                            )}
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default PaginaSimulacion;