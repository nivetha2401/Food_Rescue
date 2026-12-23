const API_BASE = import.meta.env.VITE_API_BASE_URL || '/api';

async function request(path, options = {}) {
  const token = localStorage.getItem('fr_token');
  const headers = {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {}),
    ...options.headers,
  };

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  if (!response.ok) {
    const errorBody = await response.json().catch(() => ({}));
    throw new Error(errorBody.detail || errorBody.message || `API Error (${response.status})`);
  }

  return response.json();
}

export const foodRescueApi = {
  getHealth: () => request('/health'),
  getListings: () => request('/listings'),
  getNgos: () => request('/ngos'),
  createListing: (payload) =>
    request('/listings', { method: 'POST', body: JSON.stringify(payload) }),
  claimListing: (listingId, payload) =>
    request(`/listings/${listingId}/claim`, { method: 'POST', body: JSON.stringify(payload) }),
  updateDeliveryStatus: (rescueId, status, volunteerName) =>
    request(`/deliveries/${rescueId}/status`, {
      method: 'PATCH',
      body: JSON.stringify({ status, volunteerName }),
    }),
  getAnalytics: () => request('/analytics/summary'),
  login: (credentials) =>
    request('/auth/login', { method: 'POST', body: JSON.stringify(credentials) }),
  register: (payload) =>
    request('/auth/register', { method: 'POST', body: JSON.stringify(payload) }),
  resetDemo: () => request('/admin/reset-demo', { method: 'POST' }),
};
