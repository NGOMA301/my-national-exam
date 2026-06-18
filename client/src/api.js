import axios from 'axios'
import { API_URL } from './config'
import { isOfflineMode } from './services/localStore'

const api = axios.create({
    baseURL: API_URL,
    withCredentials: true
})

api.interceptors.response.use(
    response => response,
    error => {
        if (error.response?.status === 401 && !isOfflineMode()) {
            window.location = '/login'
        }
        return Promise.reject(error)
    }
)

export default api
