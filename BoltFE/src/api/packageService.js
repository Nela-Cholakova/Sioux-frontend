import axios from "axios";
import authService from "./authService";

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
});

api.interceptors.request.use(
    (config) => {
        const token = authService.getToken();
        if (token) {
            config.headers = {
                ...config.headers,
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            };
            
            // Log request details
            console.log('Outgoing Request:', {
                url: config.url,
                method: config.method,
                headers: config.headers,
                token: token.substring(0, 20) + '...' // Log partial token for security
            });
        } else {
            console.warn('No token found for request');
        }
        return config;
    },
    (error) => Promise.reject(error)

// Request interceptor: Add auth token if available
api.interceptors.request.use(
  (config) => {
    const token = authService.getToken();
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor: Log meaningful errors
api.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response) {
      // Log detailed error information
      console.log('Response Error Details:', {
        status: error.response.status,
        statusText: error.response.statusText,
        data: error.response.data,
        headers: error.response.headers,
        config: {
          url: error.config.url,
          method: error.config.method,
          headers: error.config.headers
        }
      });

      if (error.response.status === 401) {
        // Log token information
        const token = authService.getToken();
        console.log('Current token:', token);
        if (token) {
          const decodedToken = JSON.parse(atob(token.split('.')[1]));
          console.log('Decoded token:', decodedToken);
        }

      if (error.response.status === 401) {
        // Optional: trigger logout or redirect to login
      }
    }
    return Promise.reject(error);
  }
);

// Get a single package by ID
const getPackage = async (packageId) => {
  try {
    const response = await api.get(`/packages/${packageId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching package:", error.message);
    throw error;
  }
};

// Get all packages
const getAllPackages = async () => {
  try {
    const response = await api.get("/packages");
    return Array.isArray(response.data) ? response.data : [];
  } catch (error) {
    console.error("Error fetching all packages:", error.message);
    return [];
  }
};

const createPackage = async (packageData) => {
    try {
        const token = authService.getToken();
        if (!token) {
            throw new Error('No authentication token found');
        }

        const response = await api.post('/packages/request', packageData, {
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
                'Accept': 'application/json'
            }
        });
        
        return response.data;
    } catch (error) {
        if (error.response?.status === 401) {
            console.error('Authentication error:', {
                status: error.response.status,
                data: error.response.data
            });
            throw new Error('Authentication failed. Please try logging in again.');
        }
        throw error;
    }
}

// Create a new package
const createPackage = async (packageData) => {
  try {
    const decodedToken = authService.getDecodedToken();
    const backendPackageData = {
      senderId: decodedToken?.id,
      receiverEmail: packageData.receiverEmail,
      deliveryAddressId: Number(packageData.labId),
      weight: Number(packageData.weight),
    };
    const response = await api.post("/packages/request", backendPackageData);
    return response.data;
  } catch (error) {
    if (error.response?.status === 401) {
      console.error("Unauthorized: Check authentication or permissions.");
    }
    console.error("Error creating package:", error.message);
    throw error;
  }
};

// Update a package
const updatePackage = async (packageId, packageData) => {
  try {
    const response = await api.put(`/packages/${packageId}`, packageData);
    return response.data;
  } catch (error) {
    console.error("Error updating package:", error.message);
    throw error;
  }
};

// Delete a package
const deletePackage = async (packageId) => {
  try {
    await api.delete(`/packages/${packageId}`);
  } catch (error) {
    console.error("Error deleting package:", error.message);
    throw error;
  }
};

// Add package to delivery
const addPackageToDelivery = async (request) => {
  try {
    const response = await api.post("/packages/add-to-delivery", request);
    return response.data;
  } catch (error) {
    console.error("Error adding package to delivery:", error.message);
    throw error;
  }
};

// Remove package from delivery
const removePackageFromDelivery = async (request) => {
  try {
    const response = await api.post("/packages/remove-from-delivery", request);
    return response.data;
  } catch (error) {
    console.error("Error removing package from delivery:", error.message);
    throw error;
  }
};

export default {
  getPackage,
  getAllPackages,
  createPackage,
  updatePackage,
  deletePackage,
  addPackageToDelivery,
  removePackageFromDelivery,
};
