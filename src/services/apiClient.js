// Base REST API Client with Clean Host Detection, Timeout & Error Handling

const getApiBaseUrl = () => {
  // If running locally on laptop, target local backend port 5000
  if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    return 'http://localhost:5000/api';
  }
  // On Vercel or deployed site, always target Render production backend
  return import.meta.env.VITE_API_URL || 'https://accident-detection-rescue.onrender.com/api';
};

const fetchWithTimeout = async (url, options = {}, timeoutMs = 10000) => {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      ...options,
      signal: controller.signal
    });
    clearTimeout(id);
    return response;
  } catch (error) {
    clearTimeout(id);
    throw error;
  }
};

export const apiClient = {
  async get(endpoint) {
    const baseUrl = getApiBaseUrl();
    try {
      const response = await fetchWithTimeout(`${baseUrl}${endpoint}`, {
        headers: { 'Content-Type': 'application/json' }
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      return await response.json();
    } catch (err) {
      console.warn(`API GET ${endpoint} error:`, err.message);
      return null;
    }
  },

  async post(endpoint, body = {}) {
    const baseUrl = getApiBaseUrl();
    try {
      const response = await fetchWithTimeout(`${baseUrl}${endpoint}`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      return await response.json();
    } catch (err) {
      console.warn(`API POST ${endpoint} error:`, err.message);
      return null;
    }
  },

  async put(endpoint, body = {}) {
    const baseUrl = getApiBaseUrl();
    try {
      const response = await fetchWithTimeout(`${baseUrl}${endpoint}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(body)
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      return await response.json();
    } catch (err) {
      console.warn(`API PUT ${endpoint} error:`, err.message);
      return null;
    }
  },

  async delete(endpoint) {
    const baseUrl = getApiBaseUrl();
    try {
      const response = await fetchWithTimeout(`${baseUrl}${endpoint}`, {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' }
      });
      if (!response.ok) throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      return await response.json();
    } catch (err) {
      console.warn(`API DELETE ${endpoint} error:`, err.message);
      return null;
    }
  }
};
