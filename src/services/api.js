import axios from 'axios';

const API_URL = 'http://localhost:5000/api';

export const analyzeProject = async (formData) => {
  try {
    const response = await axios.post(`${API_URL}/analyze`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 60000,
    });
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Error de conexión');
  }
};

export const planificarProyecto = async (data) => {
  try {
    console.log('Enviando a planificar:', data);
    const response = await axios.post(`${API_URL}/planificar`, data);
    console.log('Respuesta:', response.data);
    return response.data;
  } catch (error) {
    console.error('Error detallado:', error);
    throw new Error(error.response?.data?.error || 'Error al planificar');
  }
};

export const mejorarProyecto = async (data) => {
  try {
    const response = await axios.post(`${API_URL}/mejorar`, data);
    return response.data;
  } catch (error) {
    throw new Error(error.response?.data?.error || 'Error al mejorar');
  }
};