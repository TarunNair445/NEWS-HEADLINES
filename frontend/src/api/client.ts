import axios from 'axios';

const API_BASE = import.meta.env.VITE_API_URL || 'http://localhost:4000';

export const api = axios.create({
	baseURL: API_BASE,
});

api.interceptors.request.use((config) => {
	const token = localStorage.getItem('token');
	if (token) {
		config.headers = config.headers ?? {};
		config.headers.Authorization = `Bearer ${token}`;
	}
	return config;
});

// Auto-logout on invalid/missing token so stale tokens don't keep causing 401s
api.interceptors.response.use(
	(response) => response,
	(error) => {
		const status = error?.response?.status;
		const message = error?.response?.data?.error;
		if (status === 401 && (message === 'Invalid token' || message === 'Missing token')) {
			try { localStorage.removeItem('token'); } catch (_) {}
			if (typeof window !== 'undefined') {
				window.location.href = '/login';
			}
		}
		return Promise.reject(error);
	}
);

export function setToken(token: string | null) {
	if (token) localStorage.setItem('token', token);
	else localStorage.removeItem('token');
}

export function getToken(): string | null {
	return localStorage.getItem('token');
}


