export const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8080';

export const ROUTES = {
  HOME: '/',
  SEARCH: '/search',
  CATEGORIES: '/categories',
  CATEGORY: (name: string) => `/category/${encodeURIComponent(name)}`,
  MEAL: (id: string) => `/meal/${id}`,
} as const;

export const DEBOUNCE_DELAY = 300;

