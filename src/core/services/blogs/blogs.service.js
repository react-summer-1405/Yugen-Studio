import apiClient from "../../api/apiClient";

export const getBlogDetails = (NewsId) => {
  return apiClient.get(`/News/${NewsId}`);
};

export const addBlogLike = (NewsId) => {
  return apiClient.post(`/News/NewsLike/${NewsId}`, null, {
    params: {
      NewsId,
    },
  });
};

export const deleteBlogLike = (deleteEntityId) => {
  return apiClient.delete("/News/DeleteLikeNews", {
    data: {
      deleteEntityId,
    },
  });
};

export const addBlogDislike = (NewsId) => {
  return apiClient.post(`/News/NewsDissLike/${NewsId}`, null, {
    params: {
      NewsId,
    },
  });
};

export const addBlogRate = ({ NewsId, RateNumber }) => {
  return apiClient.post("/News/NewsRate", null, {
    params: { 
      NewsId,
      RateNumber,
    },
  });
};

export const addBlogFavorite = (NewsId) => {
  return apiClient.post("/News/AddFavoriteNews", null, {
    params: {
      NewsId,
    },
  });
};

export const deleteBlogFavorite = (deleteEntityId) => {
  return apiClient.delete("/News/DeleteFavoriteNews", {
    data: {
      deleteEntityId,
    },
  });
};

export const setBlogRating = ({ ContentId, RateNumber }) => {
  return apiClient.post("/News/NewsRate", null, {
    params: { NewsId: ContentId, RateNumber },
  });
};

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
