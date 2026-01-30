import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000/api/v1'

const apiClient = axios.create({
   baseURL: API_BASE_URL,
   headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
   },
})

export const PropertyService = {
   /**
    * Search for properties with filters
    * @param {Object} params Search filters
    * @returns {Promise}
    */
   search(params) {
      return apiClient.get('/properties/search', { params })
   },

   /**
    * Get all properties
    * @returns {Promise}
    */
   getAll() {
      return apiClient.get('/properties')
   },

   /**
    * Get a single property by ID
    * @param {string} id
    * @returns {Promise}
    */
   getById(id) {
      return apiClient.get(`/properties/${id}`)
   },
}

export default apiClient
