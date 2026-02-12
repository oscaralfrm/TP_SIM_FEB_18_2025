from flask import Flask, request, jsonify
from flask_cors import CORS
from soporte.Validaciones import validar_datos_formulario
from logica.GestorSimulacion import GestorSimulacion
import traceback

app = Flask(__name__)
CORS(app)

gestor_simulacion = GestorSimulacion()

@app.route('/simular', methods=['POST'])
def simular():
    try:
        datos_formulario = request.json

        lista_errores = validar_datos_formulario(datos_formulario)
        if len(lista_errores) > 0:
            return jsonify({"exito": False, "errores": lista_errores}), 400

        resultado_simulacion = gestor_simulacion.ejecutar_todas_las_simulaciones(datos_formulario)

        return jsonify({
            "exito": True,
            "datos": resultado_simulacion
        }), 200

    except Exception as e:
        print(traceback.format_exc())
        return jsonify({
            "exito": False,
            "mensaje": "Ocurrió un error en el servidor",
            "error_detalle": str(e)
        }), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)