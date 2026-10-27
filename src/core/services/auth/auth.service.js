import apiClient from "../../api/apiClient";

export const loginUser = (credentials) => {
  return apiClient.post("/Sign/Login", credentials);
};

export const sendVerifyMessage = (gmailData) => {
  return apiClient.post("/Sign/SendVerifyMessage", gmailData);
};

export const verifyMessage = (verifyData) => {
  return apiClient.post("/Sign/VerifyMessage", verifyData);
};

export const registerUser = (registerData) => {
  return apiClient.post("/Sign/Register", registerData);
};

export const forgotPassword = ({ email }) => {
  return apiClient.post("/Sign/ForgetPassword", {
    email,
    baseUrl: `${window.location.origin}/resetpassword`,
  });
};
