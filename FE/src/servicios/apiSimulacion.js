import axios from "axios";

const urlBase = 'http://localhost:5000';

const realizarSimulacion = async (datos) => {
    const respuesta = await axios.post(`${urlBase}/simular`, datos);
    return respuesta.data;
};

export default { realizarSimulacion };