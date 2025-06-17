// src/api/config.js

// Base API URL - adjust if needed
export const API_BASE_URL = 'http://localhost:8080';

// HTTP request helper with error handling
export async function fetchApi(endpoint, options = {}) {
  try {
    const url = `${API_BASE_URL}${endpoint}`;
    const response = await fetch(url, options);
    
    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      throw {
        status: response.status,
        statusText: response.statusText,
        data: errorData,
        message: errorData.message || `HTTP error ${response.status}`
      };
    }
    
    return await response.json();
  } catch (error) {
    console.error(`API request failed: ${endpoint}`, error);
    throw error;
  }
}

// Common request headers
export const getHeaders = () => ({
  'Content-Type': 'application/json',
});