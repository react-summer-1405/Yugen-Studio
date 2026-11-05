import apiClient from "../../api/apiClient"

export const getAllTeachers = () => {
    return apiClient.get('/Home/GetTeachers')
}

export const getTeacherDetails = (TeacherId) => {
    return apiClient.get(`/Home/GetTeacherDetails`, {
        params: { TeacherId }
    })
}