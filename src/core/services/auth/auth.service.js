import apiClient from "../../api/apiClient";

export const loginUser = (credentials) => {
  return apiClient.post("/Sign/Login", credentials);
};
