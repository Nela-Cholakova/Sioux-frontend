import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
});

// Get a single package by ID
const getPackage = async (packageId) => {
  try {
    const response = await api.get(`/packages/${packageId}`);
    return response.data;
  } catch (error) {
    console.error("Error fetching package:", error);
    throw error;
  }
};

// Add better error handling and response validation
const getAllPackages = async () => {
  try {
    const response = await api.get("/packages");
    console.log('API Response:', response.data); // Add this
    if (response.data && response.data.packages) {
      console.log('Extracted packages:', response.data.packages); // Add this
      return response.data.packages;
    }
    return [];
  } catch (error) {
    console.error("Error fetching all packages:", error.message);
    throw error;
  }
};
// Create a new package
const createPackage = async (packageData) => {
  try {
    const response = await api.post("/packages", packageData);
    return response.data;
  } catch (error) {
    console.error("Error creating package:", error);
    throw error;
  }
};

// Update a package
const updatePackage = async (packageId, packageData) => {
  try {
    const response = await api.put(`/packages/${packageId}`, packageData);
    return response.data;
  } catch (error) {
    console.error("Error updating package:", error);
    throw error;
  }
};

// Delete a package
const deletePackage = async (packageId) => {
  try {
    await api.delete(`/packages/${packageId}`);
  } catch (error) {
    console.error("Error deleting package:", error);
    throw error;
  }
};

// Add a package to a delivery
const addPackageToDelivery = async (request) => {
  try {
    const response = await api.post("/packages/add-to-delivery", request);
    return response.data;
  } catch (error) {
    console.error("Error adding package to delivery:", error);
    throw error;
  }
};

// Remove a package from a delivery
const removePackageFromDelivery = async (request) => {
  try {
    const response = await api.post("/packages/remove-from-delivery", request);
    return response.data;
  } catch (error) {
    console.error("Error removing package from delivery:", error);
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