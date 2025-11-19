import { ref } from 'vue'
import api from '../services/api'

/**
 * Composable para fazer requisições à API
 * @param {string} url - URL do endpoint
 * @param {object} options - Opções da requisição
 * @returns {object} Objeto com data, loading, error e métodos
 */
export const useApi = (url, options = {}) => {
  const data = ref(null)
  const loading = ref(false)
  const error = ref(null)

  const fetchData = async (params = {}) => {
    loading.value = true
    error.value = null
    
    try {
      const response = await api({
        url,
        method: options.method || 'GET',
        params: options.method === 'GET' ? params : undefined,
        data: options.method !== 'GET' ? params : undefined,
        ...options
      })
      data.value = response.data
      return response.data
    } catch (err) {
      error.value = err.response?.data || err.message
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    data,
    loading,
    error,
    fetchData
  }
}

