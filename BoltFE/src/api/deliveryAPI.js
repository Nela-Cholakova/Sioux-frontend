import { fetchApi, getHeaders } from './config';

const deliveryAPI = {

  getAllDeliveries: async function () {
    const data = await fetchApi('/deliveries');
    return data.deliveries || [];
  },

  searchDeliveries: async function (orderNumber) {
    const endpoint = orderNumber
      ? `/deliveries/search?orderNumber=${encodeURIComponent(orderNumber)}`
      : '/deliveries';

    const data = await fetchApi(endpoint);
    return data.deliveries || [];
  },

  getDeliveryById: async function (id) {
    return fetchApi(`/deliveries/${id}`);
  },

  updateDeliveryStatus: async function (deliveryId, status) {
    return fetchApi('/deliveries/status', {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({
        deliveryId,
        status
      })
    });
  },

  getDriverDeliveries: async function(driverId) {
  const data = await fetchApi(`/users/${driverId}/driver/deliveries`);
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
  }
};

export default deliveryAPI;