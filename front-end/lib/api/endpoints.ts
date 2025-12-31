import { getApiUrl } from '../config';

export const API_ENDPOINTS = {
  auth: {
    login: () => getApiUrl('/auth/login'),
    register: () => getApiUrl('/auth/register'),
    logout: () => getApiUrl('/auth/logout'),
    refresh: () => getApiUrl('/auth/refresh'),
    me: () => getApiUrl('/auth/me'),
  },
  users: {
    list: () => getApiUrl('/users'),
    getById: (id: string | number) => getApiUrl(`/users/${id}`),
    create: () => getApiUrl('/users'),
    update: (id: string | number) => getApiUrl(`/users/${id}`),
    delete: (id: string | number) => getApiUrl(`/users/${id}`),
  },
} as const;

