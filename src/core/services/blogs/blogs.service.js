import apiClient from "../../api/apiClient";

export const getNewsWithPagination = ({
  pageNumber,
  rowsOfPage,
  query,
  newsCategoryId,
  startDate,
  endDate,
  sortingCol,
  sortType,
}) => {
  return apiClient.get("/News", {
    params: {
      PageNumber: pageNumber,
      RowsOfPage: rowsOfPage,
      Query: query,
      NewsCategoryId: newsCategoryId,
      StartDate: startDate,
      EndDate: endDate,
      SortingCol: sortingCol,
      SortType: sortType,
    },
  });
};

export const getListNewsCategory = () => {
  return apiClient.get("/News/GetListNewsCategory");
};

export const getMyFavoriteNews = () => {
  return apiClient.get("/SharePanel/GetMyFavoriteNews");
};
