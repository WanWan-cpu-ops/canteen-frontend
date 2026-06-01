import axios from 'axios'
import config from '@/config'

const USE_MOCK = import.meta.env.VITE_USE_MOCK === 'true'

const request = axios.create({
  baseURL: config.baseApiUrl,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
})

request.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    return Promise.reject(error)
  }
)

if (USE_MOCK) {
  const mockPromise = import('@/mock').then(mod => mod.mockInterceptor)
  
  request.interceptors.request.use(
    async (config) => {
      const interceptor = await mockPromise
      const mockResponse = await interceptor(config)
      return Promise.reject({
        isMockResponse: true,
        response: { data: mockResponse },
        config
      })
    },
    (error) => {
      return Promise.reject(error)
    }
  )
}

request.interceptors.response.use(
  (response) => {
    return response.data
  },
  (error) => {
    if (error.isMockResponse) {
      return error.response.data
    }
    
    if (error.response) {
      switch (error.response.status) {
        case 401:
          localStorage.removeItem('token')
          localStorage.removeItem('user')
          window.location.href = '/login'
          break
        case 403:
          ElMessage.error('没有权限访问')
          break
        case 500:
          ElMessage.error('服务器错误')
          break
        default:
          ElMessage.error(error.response.data.message || '请求失败')
      }
    } else {
      ElMessage.error('网络错误，请检查后端服务')
    }
    return Promise.reject(error)
  }
)

export default request
