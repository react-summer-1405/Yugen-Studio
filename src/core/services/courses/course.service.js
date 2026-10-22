import apiClient from "../../api/apiClient";

export const getCoursesTop = (count) => {
  return apiClient.get("Home/GetCoursesTop/", {
    params: {
      Count: count,
    },
  });
};

export const getCoursesWithPagination = ({
  rowsOfPage,
  pageNumber,
  courseLevelId,
  teacherId,
  query,
  costDown,
  costUp,
  startDate,
  endDate,
  sortingCol,
  sortType,
}) => {
  return apiClient.get("/Home/GetCoursesWithPagination", {
    params: {
      RowsOfPage: rowsOfPage,
      PageNumber: pageNumber,
      courseLevelId: courseLevelId,
      TeacherId: teacherId,
      Query: query,
      CostDown: costDown,
      CostUp: costUp,
      StartDate: startDate,
      EndDate: endDate,
      SortingCol: sortingCol,
      SortType: sortType,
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

export const getAllCourseLevel = () => {
  return apiClient.get("/CourseLevel/GetAllCourseLevel");
};

export const addCourseReserve = ({ courseId }) => {
  return apiClient.post("/CourseReserve/ReserveAdd", {
    courseId,
  });
};

export const deleteCourseReserve = ({ courseId }) => {
  return apiClient.delete("/CourseReserve", {
    id: courseId,
  });
};

export const getMyCourses = ({
  pageNumber,
  rowsOfPage,
  sortingCol,
  sortType,
  query,
}) => {
  return apiClient.get("/SharePanel/GetMyCourses", {
    params: {
      PageNumber: pageNumber,
      RowsOfPage: rowsOfPage,
      SortingCol: sortingCol,
      SortType: sortType,
      query: query,
    },
  });
};

export const getMyCoursesReserve = () => {
  return apiClient.get("/SharePanel/GetMyCoursesReserve");
};

export const getMyFavoriteCourses = () => {
  return apiClient.get("/SharePanel/GetMyFavoriteCourses");
};
