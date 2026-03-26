import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:8000/api/',
  headers: {
    'Content-Type': 'application/json',
  },
});

export const getExpenses = () => api.get('expenses/');
export const createExpense = (data) => api.post('expenses/', data);
export const deleteExpense = (id) => api.delete(`expenses/${id}/`);
export const updateExpense = (id, data) => api.put(`expenses/${id}/`, data);

export default api;
