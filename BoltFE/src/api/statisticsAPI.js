import { fetchApi } from './config.js';


export const statisticsAPI = {
  
  async getTotalDeliveries() {
    try {
      const response = await fetchApi('/statistics/deliveries/total');
      return response;
    } catch (error) {
      console.error('Error fetching total deliveries:', error);
      throw error;
    }
  },

  async getDeliveriesByDateRange(startDate, endDate) {
    try {
      // Format dates to ISO string format expected by backend
      const startDateISO = startDate.toISOString();
      const endDateISO = endDate.toISOString();
      
      const endpoint = `/statistics/deliveries/date-range?startDate=${encodeURIComponent(startDateISO)}&endDate=${encodeURIComponent(endDateISO)}`;
      const response = await fetchApi(endpoint);
      return response;
    } catch (error) {
      console.error('Error fetching deliveries by date range:', error);
      throw error;
    }
  },

  async getDeliveriesByStatusAndDateRange(status, startDate, endDate) {
    try {
      // Format dates to ISO string format expected by backend
      const startDateISO = startDate.toISOString();
      const endDateISO = endDate.toISOString();
      
      const endpoint = `/statistics/deliveries/status-date-range?status=${encodeURIComponent(status)}&startDate=${encodeURIComponent(startDateISO)}&endDate=${encodeURIComponent(endDateISO)}`;
      const response = await fetchApi(endpoint);
      return response;
    } catch (error) {
      console.error('Error fetching deliveries by status and date range:', error);
      throw error;
    }
  }
};

export default statisticsAPI;
