import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const api = axios.create({
  baseURL: API_URL,
});

const getDeliveryStatus = async (deliveryId) => {
  try {
    const response = await api.get(`/deliveries/${deliveryId}/status`);
    return response.data;
  } catch (error) {
    console.error("Error fetching delivery status:", error);
    throw error;
  }
};


const updateDeliveryStatus = async (deliveryId, status) => {
  try {
    const response = await api.put(`/deliveries/status`, {
      deliveryId,
      status
    });
    return response.data;
  } catch (error) {
    console.error("Error updating delivery status:", error);
    throw error;
  }
};

export default {
  getDeliveryStatus,
  updateDeliveryStatus,
};
