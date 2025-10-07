import axios from 'axios';

const axiosInstance = axios.create({
  baseURL: 'https://api-test.mycloud.uz',
  headers: {
    'Accept': 'application/json',
    'Content-Type': 'application/json', 
  },
  timeout: 10000,
});

axiosInstance.interceptors.response.use(
  response => response,
  error => {
    console.error('API xatosi:', error.response?.data || error.message);
    return Promise.reject(error);
  }
);

export default axiosInstance;