import apiClient from "../../api/apiClient"

export const getCoursesTop = (count) => {
    return apiClient.get('Home/GetCoursesTop/' , {
        params:{
            Count : count,
        },
    })
}