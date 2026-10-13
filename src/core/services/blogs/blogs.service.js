import apiClient from "../../api/apiClient";

export const getNewsWithPagination = ({
  pageNumber,
  rowsOfPage,
  query,
  newsCategoryId,
  startDate,
  endDate,
}) => {
  return apiClient.get("/News", {
    params: {
      PageNumber: pageNumber,
      RowsOfPage: rowsOfPage,
      Query: query,
      NewsCategoryId: newsCategoryId,
      StartDate: startDate,
      EndDate: endDate,
    },
  });
};

export const getListNewsCategory = () => {
  return apiClient.get('/News/GetListNewsCategory')
} 
