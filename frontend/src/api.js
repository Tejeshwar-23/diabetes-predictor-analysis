/**
 * API Configuration
 * Axios instance pointing to the FastAPI backend
 */

import axios from 'axios';

const API_BASE_URL = 'http://localhost:8000';

const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
    timeout: 30000, // 30 second timeout for model prediction
});

/**
 * Send patient data for diabetes prediction.
 * @param {Object} data - Patient medical data (8 features)
 * @returns {Promise<{prediction: string, probability: number}>}
 */
export const predictDiabetes = async (data) => {
    const response = await api.post('/predict', data);
    return response.data;
};

/**
 * Check if the backend API is healthy.
 * @returns {Promise<{status: string}>}
 */
export const healthCheck = async () => {
    const response = await api.get('/health');
    return response.data;
};

export default api;
