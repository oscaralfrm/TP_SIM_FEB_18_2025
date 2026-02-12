import React from 'react';

const TablaResultados = ({ listaVectores }) => {

    if (!listaVectores || listaVectores.length === 0) {
        return (
            <div className="alert alert-secondary text-center mt-3">
                No hay datos para mostrar en este rango.
            </div>
        );
    }

    const formatoDinero = (valor) => valor ? `$${Number(valor).toFixed(2)}` : '$0.00';
    const formatoDecimal = (valor) => valor !== undefined ? Number(valor).toFixed(4) : '';

    return (
        <div className="table-responsive mt-3 shadow-sm border" style={{ maxHeight: '600px', overflowY: 'auto' }}>
            <table className="table table-striped table-hover table-sm text-center align-middle mb-0" style={{ fontSize: '0.9rem' }}>
                <thead className="table-dark sticky-top">
                    <tr>
                        <th>Día</th>
                        <th>RND</th>
                        <th>Demanda</th>
                        <th>Cant. Compra</th>
                        <th>Cant. Venta</th>
                        <th>Devolución</th>
                        <th>Dem. Insat.</th>
                        <th>Ing. Ventas</th>
                        <th>Ing. Devol.</th>
                        <th>Costo Compra</th>
                        <th>Costo Oport.</th>
                        <th>Ganancia Neta</th>
                        <th>Ganancia Acum.</th>
                    </tr>
                </thead>
                <tbody>
                    {listaVectores.map((fila, indice) => (
                        <tr key={indice}>
                            <td className="fw-bold">{fila.dia}</td>
                            <td>{formatoDecimal(fila.rnd)}</td>
                            <td>{fila.demanda}</td>
                            <td className="table-info fw-bold">{fila.cantidad_comprada}</td>
                            <td>{fila.ventas}</td>
                            <td>{fila.devoluciones}</td>
                            <td className={fila.demanda_insatisfecha > 0 ? "text-danger fw-bold" : ""}>
                                {fila.demanda_insatisfecha}
                            </td>
                            <td>{formatoDinero(fila.ingreso_ventas)}</td>
                            <td>{formatoDinero(fila.ingreso_devoluciones)}</td>
                            <td>{formatoDinero(fila.costo_compra)}</td>
                            <td>{formatoDinero(fila.costo_oportunidad)}</td>
                            <td className={fila.ganancia_dia >= 0 ? "text-success fw-bold" : "text-danger fw-bold"}>
                                {formatoDinero(fila.ganancia_dia)}
                            </td>
                            <td className="bg-light fw-bold text-end pe-3">
                                {formatoDinero(fila.ganancia_acumulada)}
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
};

export default TablaResultados;