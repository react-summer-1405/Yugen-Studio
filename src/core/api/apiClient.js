import axios from "axios";

const API_BASE_URL = "https://fe-api.hexorix.net/";

const apiClient = axios.create({
  baseURL: API_BASE_URL,
});

apiClient.interceptors.request.use((config) => {
  console.log("درخواست شما ارسال شد");
  return config;
});

apiClient.interceptors.response.use(
  (data) => {
    return data;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient