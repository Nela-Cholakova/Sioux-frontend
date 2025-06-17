import { fetchApi } from './config';

const labAPI = {

  getAllLabs: async function() {
    const data = await fetchApi('/labs');
    return data.labs || [];
  },

  getLabById: async function(id) {
    return fetchApi(`/labs/${id}`);
  }
};

export default labAPI;