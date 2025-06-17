import axios from 'axios';
import authService from './authService';

const API_URL = import.meta.env.VITE_API_URL;

const deliveryAPI = {
  getAuthHeaders: () => {
    const token = authService.getToken();
    return {
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
      }
    };
  },

  getAllDeliveries: async function () {
    const { data } = await axios.get(`${API_URL}/deliveries`, this.getAuthHeaders());
    return data.deliveries || [];
  },

  searchDeliveries: async function (orderNumber) {
    const endpoint = orderNumber
        ? `${API_URL}/deliveries/search?orderNumber=${encodeURIComponent(orderNumber)}`
        : `${API_URL}/deliveries`;

    const { data } = await axios.get(endpoint, this.getAuthHeaders());
    return data.deliveries || [];
  },

  getDeliveryById: async function (id) {
    const { data } = await axios.get(`${API_URL}/deliveries/${id}`, this.getAuthHeaders());
    return data;
  },

  updateDeliveryStatus: async function (deliveryId, status) {
    return axios.put(
        `${API_URL}/deliveries/status`,
        { deliveryId, status },
        this.getAuthHeaders()
    );
  },

  getDriverDeliveries: async function (driverId) {
    const { data } = await axios.get(
        `${API_URL}/users/${driverId}/driver/deliveries`,
        this.getAuthHeaders()
    );
    return data.deliveries || [];
  },

  mapStatus: function (backendStatus) {
    const statusMap = {
      'PENDING': 'Pending',
      'IN_TRANSIT': 'In Transit',
      'DELIVERED': 'Delivered',
      'CANCELLED': 'Cancelled'
    };
    return statusMap[backendStatus] || backendStatus;
  },

  updatePackageStatus: async function (packageId, currentDisplayStatus, reverse = false) {
    const statusReverseMap = {
      'Pending': 'PENDING',
      'In Transit': 'IN_TRANSIT',
      'Delivered': 'DELIVERED',
      'Cancelled': 'CANCELLED'
    };

    const forwardFlow = {
      'PENDING': 'IN_TRANSIT',
      'IN_TRANSIT': 'DELIVERED',
      'DELIVERED': 'DELIVERED',
      'CANCELLED': 'CANCELLED'
    };

    const backwardFlow = {
      'DELIVERED': 'IN_TRANSIT',
      'IN_TRANSIT': 'PENDING',
      'PENDING': 'PENDING',
      'CANCELLED': 'CANCELLED'
    };

    const backendStatus = statusReverseMap[currentDisplayStatus] || currentDisplayStatus;
    const newStatus = reverse ? backwardFlow[backendStatus] : forwardFlow[backendStatus];

    console.log(packageId);
    return axios.put(
        `${API_URL}/packages/${packageId}`,
        { status: newStatus },
        this.getAuthHeaders()
    );
  }
};

export default deliveryAPI;
