import axios from "axios";
import authService from "./authService";

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
});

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
