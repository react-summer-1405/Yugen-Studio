import apiClient from "../../api/apiClient";

export const getCoursesTop = (count) => {
  return apiClient.get("Home/GetCoursesTop/", {
    params: {
      Count: count,
    },
  });
};

export const getCoursesWithPagination = ({ rowsOfPage, pageNumber }) => {
  return apiClient.get("/Home/GetCoursesWithPagination", {
    params: {
      RowsOfPage: rowsOfPage,
      PageNumber: pageNumber,
    },
  });
};

export const getCourseDetails = ({ CourseId }) => {
  return apiClient.get("/Home/GetCourseDetails", {
    params: {
      CourseId,
    },
  });
};
