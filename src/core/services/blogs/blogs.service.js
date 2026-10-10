import apiClient from "../../api/apiClient"

export const getNewsWithPagination = ({pageNumber , rowsOfPage}) => {
    return apiClient.get('/News', {
        params: {
            PageNumber: pageNumber,
            RowsOfPage: rowsOfPage,
        }
    })
}