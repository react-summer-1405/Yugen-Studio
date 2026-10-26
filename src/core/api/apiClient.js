import axios from "axios";

// const API_BASE_URL = "https://fe-api.hexorix.net/";
const API_BASE_URL = "http://87.107.2.216:3001/";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  console.log("درخواست شما ارسال شد");
  const token =
    localStorage.getItem("token") ?? sessionStorage.getItem("token");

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
