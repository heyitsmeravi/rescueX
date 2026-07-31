// Base REST API Client with Dynamic Host Detection, Timeout & Error Handling

const getApiBaseUrl = () => {
  // If running locally in browser, automatically target local backend
  if (typeof window !== 'undefined' && (window.location.hostname === 'localhost' || window.location.hostname === '127.0.0.1')) {
    return 'http://localhost:5000/api';
  }
  return import.meta.env.VITE_API_URL || localStorage.getItem('iot_server_url') || 'https://accident-detection-rescue.onrender.com/api';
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
