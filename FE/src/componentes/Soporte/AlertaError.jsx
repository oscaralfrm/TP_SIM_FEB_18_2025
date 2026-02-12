import React from 'react';

const AlertaError = ({ mensaje, cerrar }) => {
    if (!mensaje) return null;

    return (
        <div className="alert alert-danger alert-dismissible fade show mt-3" role="alert">
            <strong>Atención:</strong> {mensaje}
            <button 
                type="button" 
                className="btn-close" 
                aria-label="Close" 
                onClick={cerrar}
            ></button>
        </div>
    );
};

export default AlertaError;