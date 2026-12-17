// 1. Tạo Axios Instance

//    Cấu hình baseURL, timeout và headers mặc định.
// 2. Viết hàm GET

//    Dùng để lấy dữ liệu ticker từ backend.
// 3. Viết POST, PUT, PATCH, DELETE

//    Tái sử dụng Axios Instance đã tạo.
// 4. Xử lý lỗi tập trung

//    Xử lý lỗi HTTP, lỗi mạng và lỗi từ backend.
// 5. Chuẩn bị gắn JWT Token

//    Sau này Admin đăng nhập, các request cần gửi token qua Authorization Header.

import axios from 'axios'
const BASE_URL = import.meta.env.VITE_API_BASE_URL

const apiClient = axios.create({
  baseURL: BASE_URL,
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
})

// apiClient.interceptors.request.use(
//   (config) => {
//     const token = localStorage.getItem('accessToken')
//     if(token) {
//       config.headers['Authorization'] = `Bearer ${token}`
//     }
//     return config
//   },
//   (error) => {
//     return Promise.reject(error)
//   }
// )

// apiClient.interceptors.response.use(
//   (response) => {
//     return response.data
//   },
//   async (error) => {
//     const originalRequest = error.config
//     if(error.response  && error.response.status === 401 && originalRequest._retry)
//   }
// )

// Get

async function get<T>(url: string): Promise<T> {
  const response = await apiClient.get<T>(url)
  return response.data
}

//Post
async function post<T, D>(url: string, data: D): Promise<T> {
  const response = await apiClient.post<T>(url, data)
  return response.data
}

// Put
async function put<T, D>(url: string, data: D): Promise<T> {
  const response = await apiClient.put<T>(url, data)
  return response.data
}

//Patch
async function patch<T, D>(url: string, data: D): Promise<T> {
  const response = await apiClient.patch<T>(url, data)
  return response.data
}

//delete
async function remove<T>(url: string): Promise<T> {
  const response = await apiClient.delete<T>(url)
  return response.data
}



export {
  get,
  post,
  put,
  patch,
  remove,
}
