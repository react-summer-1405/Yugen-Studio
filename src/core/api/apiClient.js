import axios from "axios";
import Cookies from "js-cookie";

// export const API_BASE_URL = "https://fe-api.hexorix.net/";
export const API_BASE_URL = "http://87.107.2.216:3001/";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  const token = Cookies.get("token");

  if (token) config.headers.Authorization = `Bearer ${token}`;

  return config;
});

apiClient.interceptors.response.use(
  (data) => {
    return data;
  },
  (error) => {
    return Promise.reject(error);
  },
);

export default apiClient;
