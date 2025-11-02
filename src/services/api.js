// frontend/src/services/api.js
import axios from 'axios';
import fileDownload from 'js-file-download';

const apiClient = axios.create({
 baseURL: 'http://localhost:5000/api',
});

export const uploadLogFile = (formData) => {
 return apiClient.post('/upload', formData, {
  headers: { 'Content-Type': 'multipart/form-data' },
 });
};

export const getLogs = (params) => {
 return apiClient.get('/logs', { params });
};

export const getSeverityAnalytics = (params) => {
 return apiClient.get('/analytics/severity', { params });
};

export const getErrorFrequency = (params) => {
 return apiClient.get('/analytics/error-frequency', { params });
};

export const exportLogs = async (params, format) => {
 const response = await apiClient.get('/export', { params: { ...params, format }, responseType: 'blob' });
 fileDownload(response.data, `logs-${Date.now()}.${format}`);
};