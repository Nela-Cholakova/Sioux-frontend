import { fetchApi, getHeaders } from './config';

const packageAPI = {
 
  getAllPackages: async function() {
    const data = await fetchApi('/packages');
    return data.packages || [];
  },


  getPackageById: async function(id) {
    return fetchApi(`/packages/${id}`);
  },


  addPackageToDelivery: async function(data) {
    return fetchApi('/packages/add-to-delivery', {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(data)
    });
  }
};

export default packageAPI;