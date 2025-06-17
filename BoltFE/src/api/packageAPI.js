import { fetchApi, getHeaders } from './config';
import authService from './authService';

const packageAPI = {
 
  getAllPackages: async function() {
    const token = authService.getToken();
    const headers = {
      ...getHeaders(),
      ...(token && { Authorization: `Bearer ${token}` })
    };
    
    const data = await fetchApi('/packages', {
      headers
    });
    return data.packages || [];
  },


  getPackageById: async function(id) {
    const token = authService.getToken();
    const headers = {
      ...getHeaders(),
      ...(token && { Authorization: `Bearer ${token}` })
    };
    
    return fetchApi(`/packages/${id}`, {
      headers
    });
  },


  addPackageToDelivery: async function(data) {
    const token = authService.getToken();
    const headers = {
      ...getHeaders(),
      ...(token && { Authorization: `Bearer ${token}` })
    };
    
    return fetchApi('/packages/add-to-delivery', {
      method: 'POST',
      headers,
      body: JSON.stringify(data)
    });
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

    console.log('Updating package', packageId, 'to status:', newStatus);
    
    const token = authService.getToken();
    const headers = {
      ...getHeaders(),
      ...(token && { Authorization: `Bearer ${token}` })
    };
    
    const requestBody = {
      status: newStatus
    };
    
    return fetchApi(`/packages/${packageId}`, {
      method: 'PUT',
      headers,
      body: JSON.stringify(requestBody)
    });
  }
};

export default packageAPI;