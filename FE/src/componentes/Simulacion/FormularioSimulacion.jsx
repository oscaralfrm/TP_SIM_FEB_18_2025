import React, { useState } from 'react';
import { useForm, useFieldArray } from 'react-hook-form';
import AlertaError from '../Soporte/AlertaError';

const FormularioSimulacion = ({ procesarSimulacion, alLimpiar }) => {
    const [errorValidacion, setErrorValidacion] = useState(null);

    const { register, control, handleSubmit, watch, reset, formState: { errors } } = useForm({
        defaultValues: {
            dias_simulacion: 100,
            costo_unitario: 10,
            precio_venta: 15,
            precio_devolucion: 2,
            costo_oportunidad: 3,
            activar_politica_a: true,
            cantidad_politica_b: 0,
            cantidad_politica_c: 0,
            tabla_demandas: [
                { demanda: 20, probabilidad: 0.20 },
                { demanda: 30, probabilidad: 0.80 }
            ],
            visualizacion_inicio: 1,
            visualizacion_cantidad: 50
        }
    });

    const { fields, append, remove } = useFieldArray({
        control,
        name: "tabla_demandas"
    });

    const filasDemanda = watch("tabla_demandas");
    const sumaProbabilidades = filasDemanda?.reduce((acumulado, actual) => acumulado + Number(actual.probabilidad || 0), 0) || 0;

    const enviarFormulario = (datos) => {
        setErrorValidacion(null);

        if (Math.abs(sumaProbabilidades - 1.0) > 0.001) {
            setErrorValidacion(`La suma de probabilidades es ${sumaProbabilidades.toFixed(2)}. Debe ser 1.00`);
            return;
        }

        const listaDemandas = datos.tabla_demandas.map(f => Number(f.demanda));
        const listaProbabilidades = datos.tabla_demandas.map(f => Number(f.probabilidad));

        const objetoParaBackend = {
            demandas: listaDemandas,
            probabilidades: listaProbabilidades,
            costo_unitario: Number(datos.costo_unitario),
            precio_venta: Number(datos.precio_venta),
            precio_devolucion: Number(datos.precio_devolucion),
            costo_oportunidad: Number(datos.costo_oportunidad),
            dias_simulacion: Number(datos.dias_simulacion),
            politicas: {
                politica_a: datos.activar_politica_a,
                politica_b: Number(datos.cantidad_politica_b),
                politica_c: Number(datos.cantidad_politica_c)
            },
            visualizacion: {
                desde_dia: Number(datos.visualizacion_inicio),
                cantidad_dias: Number(datos.visualizacion_cantidad)
            }
        };

        procesarSimulacion(objetoParaBackend);
    };

    const manejarLimpieza = () => {
        reset();
        setErrorValidacion(null);
        if (alLimpiar) {
            alLimpiar();
        }
    };

    return (
        <div className="card p-4 shadow-sm border-0">
            <div className="d-flex justify-content-between align-items-center mb-3">
                <h4 className="m-0 text-success">Configuración de Parámetros</h4>
                <button type="button" className="btn btn-outline-secondary btn-sm" onClick={manejarLimpieza}>
                    Restablecer Campos
                </button>
            </div>
            
            <form onSubmit={handleSubmit(enviarFormulario)}>
                
                <h5 className="mt-2 text-secondary">Variables Económicas</h5>
                <div className="row mb-3">
                    <div className="col-md-3">
                        <label className="form-label">Días a Simular</label>
                        <input type="number" className="form-control" {...register("dias_simulacion", { required: true, min: 1 })} />
                        {errors.dias_simulacion && <small className="text-danger">Requerido</small>}
                    </div>
                    <div className="col-md-3">
                        <label className="form-label">Costo Unitario ($)</label>
                        <input type="number" step="0.01" className="form-control" {...register("costo_unitario", { required: true, min: 0 })} />
                    </div>
                    <div className="col-md-3">
                        <label className="form-label">Precio Venta ($)</label>
                        <input type="number" step="0.01" className="form-control" {...register("precio_venta", { required: true, min: 0 })} />
                    </div>
                     <div className="col-md-3">
                        <label className="form-label">Precio Devolución ($)</label>
                        <input type="number" step="0.01" className="form-control" {...register("precio_devolucion", { required: true, min: 0 })} />
                    </div>
                </div>

                <div className="row mb-4">
                    <div className="col-md-3">
                        <label className="form-label">Costo Oportunidad ($)</label>
                        <input type="number" step="0.01" className="form-control" {...register("costo_oportunidad", { required: true, min: 0 })} />
                    </div>
                </div>

                <hr />

                <h5 className="mb-3 text-secondary">Distribución de Demanda</h5>
                <div className="table-responsive mb-3">
                    <table className="table table-sm table-bordered text-center">
                        <thead className="table-light">
                            <tr>
                                <th>Demanda</th>
                                <th>Probabilidad</th>
                                <th style={{width: '60px'}}>Borrar</th>
                            </tr>
                        </thead>
                        <tbody>
                            {fields.map((campo, indice) => (
                                <tr key={campo.id}>
                                    <td>
                                        <input 
                                            type="number" 
                                            className="form-control form-control-sm"
                                            {...register(`tabla_demandas.${indice}.demanda`, { required: true })}
                                        />
                                    </td>
                                    <td>
                                        <input 
                                            type="number" 
                                            step="0.01" 
                                            className="form-control form-control-sm"
                                            {...register(`tabla_demandas.${indice}.probabilidad`, { required: true, min: 0, max: 1 })}
                                        />
                                    </td>
                                    <td>
                                        {fields.length > 1 && (
                                            <button 
                                                type="button" 
                                                className="btn btn-outline-danger btn-sm"
                                                onClick={() => remove(indice)}
                                            >
                                                X
                                            </button>
                                        )}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                        <tfoot>
                            <tr>
                                <td className="text-end fw-bold">Suma Probabilidades:</td>
                                <td className={Math.abs(sumaProbabilidades - 1.0) < 0.001 ? "text-success fw-bold" : "text-danger fw-bold"}>
                                    {sumaProbabilidades.toFixed(2)}
                                </td>
                                <td>
                                    <button 
                                        type="button" 
                                        className="btn btn-outline-success btn-sm w-100"
                                        onClick={() => append({ demanda: 0, probabilidad: 0 })}
                                    >
                                        +
                                    </button>
                                </td>
                            </tr>
                        </tfoot>
                    </table>
                </div>

                <hr />

                <h5 className="mb-3 text-secondary">Políticas de Inventario</h5>
                <div className="row mb-3 align-items-center">
                    <div className="col-md-4">
                        <div className="form-check p-3 border rounded bg-light">
                            <input className="form-check-input" type="checkbox" {...register("activar_politica_a")} id="checkPolA" />
                            <label className="form-check-label fw-bold" htmlFor="checkPolA">
                                Política A (Demanda Anterior)
                            </label>
                        </div>
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Política B (Cantidad Fija)</label>
                        <input type="number" className="form-control" {...register("cantidad_politica_b")} placeholder="0 para desactivar" />
                    </div>
                    <div className="col-md-4">
                        <label className="form-label">Política C (Cantidad Fija)</label>
                        <input type="number" className="form-control" {...register("cantidad_politica_c")} placeholder="0 para desactivar" />
                    </div>
                </div>

                <hr />

                <h5 className="mb-3 text-secondary">Parámetros de Visualización</h5>
                <div className="row mb-3">
                    <div className="col-md-6">
                        <label className="form-label">Mostrar desde el día</label>
                        <input type="number" className="form-control" {...register("visualizacion_inicio", { min: 1 })} />
                    </div>
                    <div className="col-md-6">
                        <label className="form-label">Cantidad de filas a mostrar</label>
                        <input type="number" className="form-control" {...register("visualizacion_cantidad", { max: 500 })} />
                        <div className="form-text">Máximo 500 filas</div>
                    </div>
                </div>

                <AlertaError mensaje={errorValidacion} cerrar={() => setErrorValidacion(null)} />

                <div className="d-flex justify-content-end gap-2 mt-4">
                    <button type="button" className="btn btn-secondary btn-lg" onClick={manejarLimpieza}>
                        Limpiar
                    </button>
                    <button type="submit" className="btn btn-primary btn-lg px-5">
                        Simular
                    </button>
                </div>
            </form>
        </div>
    );
};

export default FormularioSimulacion;