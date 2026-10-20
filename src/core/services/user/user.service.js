import apiClient from "../../api/apiClient";

export const getUserDetails = (userId) => {
    return apiClient.get(`User/UserDetails/${userId}`)
};

export const updateUser = (userData) => {
    return apiClient.put(`User/UpdateUser` , userData)
}
