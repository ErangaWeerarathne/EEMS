import axios from 'axios';

const API_BASE_URL = 'http://localhost:5000/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  withCredentials: false, // Important: Set to false for development
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Add response interceptor to handle errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    console.error('API Error:', error);
    return Promise.reject(error);
  }
);

export const authAPI = {
  login: (credentials: { username: string; password: string }) =>
    api.post('/auth/login', credentials),
  register: (userData: any) => api.post('/auth/register', userData),
};

export const equipmentAPI = {
  getAll: () => api.get('/equipment'),
  getById: (id: number) => api.get(`/equipment/${id}`),
  create: (equipment: any) => api.post('/equipment', equipment),
  update: (id: number, equipment: any) => api.put(`/equipment/${id}`, equipment),
  delete: (id: number) => api.delete(`/equipment/${id}`),
  search: (searchTerm: string) => api.get(`/equipment/search?searchTerm=${searchTerm}`),
};

export const categoriesAPI = {
  getAll: () => api.get('/categories'),
  getHierarchy: () => api.get('/categories/hierarchy'),
  getMainCategories: () => api.get('/categories/main'),
  getSubCategories: (mainCategoryId: number) => api.get(`/categories/subcategories/${mainCategoryId}`),
  getEquipmentTypes: (subCategoryId: number) => api.get(`/categories/equipmenttypes/${subCategoryId}`),
  getSubEquipment: (equipmentTypeId: number) => api.get(`/categories/subequipment/${equipmentTypeId}`),
  getSpecificUnits: (subEquipmentId: number) => api.get(`/categories/specificunits/${subEquipmentId}`),
};

export default api;