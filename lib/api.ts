import axios from 'axios';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000/api';

// Create axios instance
const api = axios.create({
    baseURL: API_BASE_URL,
    headers: {
        'Content-Type': 'application/json',
    },
});

// Add auth token to requests
api.interceptors.request.use(
    (config) => {
        const token = localStorage.getItem('token');
        if (token) {
            config.headers.Authorization = `Bearer ${token}`;
        }
        return config;
    },
    (error) => {
        return Promise.reject(error);
    }
);

// Handle response errors
api.interceptors.response.use(
    (response) => response,
    (error) => {
        if (error.response?.status === 401) {
            // Token expired or invalid
            localStorage.removeItem('token');
            localStorage.removeItem('user');
            window.location.href = '/login';
        }
        return Promise.reject(error);
    }
);

// Auth API
export const authAPI = {
    register: (data: any) => api.post('/auth/register', data),
    login: (data: any) => api.post('/auth/login', data),
    getMe: () => api.get('/auth/me'),
    updateProfile: (data: any) => api.put('/auth/profile', data),
};

// Request API
export const requestAPI = {
    create: (data: any) => api.post('/requests', data),
    getMyRequests: () => api.get('/requests/my-requests'),
    getById: (id: string) => api.get(`/requests/${id}`),
    getAll: (params?: any) => api.get('/requests', { params }),
    updateStatus: (id: string, data: any) => api.patch(`/requests/${id}/status`, data),
    addRemark: (id: string, data: any) => api.post(`/requests/${id}/remarks`, data),
    reject: (id: string, data: any) => api.post(`/requests/${id}/reject`, data),
    getStats: () => api.get('/requests/stats/overview'),
};

// Upload API
export const uploadAPI = {
    uploadFile: (file: File) => {
        const formData = new FormData();
        formData.append('file', file);
        return api.post('/upload', formData, {
            headers: {
                'Content-Type': 'multipart/form-data',
            },
        });
    },
};

export default api;
