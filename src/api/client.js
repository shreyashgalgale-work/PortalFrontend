import axios from 'axios'

// In development, Vite proxies /api → http://localhost:5288.
// In production, set VITE_API_BASE_URL env variable or fall back to relative path.
const baseURL =
  import.meta.env.VITE_API_BASE_URL ?? '/api/v1'

const client = axios.create({
  baseURL,
  headers: { 'Content-Type': 'application/json' },
})

// Attach JWT token to every request
client.interceptors.request.use(
  (cfg) => {
    const token = localStorage.getItem('token')
    if (token) {
      cfg.headers.Authorization = `Bearer ${token}`
    }
    return cfg
  },
  (error) => Promise.reject(error)
)

// Handle 401 globally — clear storage and redirect to login
client.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      localStorage.removeItem('token')
      localStorage.removeItem('user')
      localStorage.removeItem('permittedPages')
      window.location.href = '/login'
    }
    return Promise.reject(error)
  }
)

export default client
