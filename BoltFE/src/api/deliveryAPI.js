import { fetchApi, getHeaders, API_BASE_URL } from './config';

const deliveryAPI = {

    getAllDeliveries: async function() {
    const data = await fetchApi('/deliveries');
    if (data.deliveries && data.deliveries.length > 0) {
    }
    return data.deliveries || [];
    },


  searchDeliveries: async function(orderNumber) {
    const endpoint = orderNumber 
      ? `/deliveries/search?orderNumber=${encodeURIComponent(orderNumber)}`
      : '/deliveries';
      
    const data = await fetchApi(endpoint);
    return data.deliveries || [];
  },


  getDeliveryById: async function(id) {
    return fetchApi(`/deliveries/${id}`);
  },


  updateDeliveryStatus: async function(deliveryId, status) {
    return fetchApi('/deliveries/status', {
      method: 'PUT',
      headers: getHeaders(),
      body: JSON.stringify({
        deliveryId,
        status
      })
    });
  },


  mapStatus: function(backendStatus) {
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