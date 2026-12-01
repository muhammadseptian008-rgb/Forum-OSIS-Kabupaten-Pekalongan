import axios from 'axios';

// Di development, Vite mem-proxy /api dan /uploads ke backend (lihat vite.config.js).
// Di production, frontend dan API biasanya satu domain sehingga cukup path relatif.
// Jika API berada di domain lain, isi VITE_API_URL, misal: https://api.domain.com/api
const rawBaseUrl = (import.meta.env.VITE_API_URL || '/api').replace(/\/+$/, '');

export const API_ORIGIN = /^https?:\/\//i.test(rawBaseUrl)
    ? new URL(rawBaseUrl).origin
    : '';

export const api = axios.create({
    baseURL: rawBaseUrl,
    timeout: 20000
});

// Ubah path /uploads/... menjadi URL yang bisa diakses dari frontend.
export const assetUrl = (value) => {
    if (!value) return '';
    if (/^(https?:)?\/\//i.test(value) || value.startsWith('data:') || value.startsWith('blob:')) {
        return value;
    }
    return `${API_ORIGIN}${value.startsWith('/') ? value : `/${value}`}`;
};

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
}, (error) => Promise.reject(error));

api.interceptors.response.use(
    (response) => response,
    (error) => {
        const status = error.response?.status;
        const url = error.config?.url || '';
        const isLoginRequest = url.includes('/auth/login');

        if (status === 401 && !isLoginRequest) {
            localStorage.removeItem('token');
            localStorage.removeItem('role');
            if (window.location.pathname.startsWith('/admin')) {
                window.location.assign('/admin/login');
            }
        }

        return Promise.reject(error);
    }
);

export default api;
