import apiClient from "../../api/apiClient";

export const getUserDetails = (userId) => {
    return apiClient.get(`/User/UserDetails/${userId}`)
};
