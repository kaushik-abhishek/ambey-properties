export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
  },
  PROPERTIES: {
    LIST: '/properties/',
    ADMIN_LIST: '/properties/admin/all',
    DETAIL: (slug: string) => `/properties/${slug}`,
  },
  PROJECTS: {
    LIST: '/projects/',
    ADMIN_LIST: '/projects/admin/all',
    DETAIL: (slug: string) => `/projects/${slug}`,
  },
  LEADS: {
    LIST: '/leads/',
    DETAIL: (id: string) => `/leads/${id}`,
  },
  UPLOAD: '/upload/'
} as const;

export const QUERY_KEYS = {
  ADMIN_PROPERTIES: 'admin-properties',
  PUBLIC_PROPERTIES: 'public-properties',
  PROPERTY_DETAIL: (slug: string) => ['property', slug],
  
  ADMIN_PROJECTS: 'admin-projects',
  PUBLIC_PROJECTS: 'public-projects',
  PROJECT_DETAIL: (slug: string) => ['project', slug],

  ADMIN_LEADS: 'admin-leads',
} as const;
