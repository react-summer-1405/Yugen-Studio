import apiClient from "../../api/apiClient";

export const getCourseOrBlogInLandingSearch = ({ variant, query }) => {
  if (variant == "course") {
    return apiClient.get("/Home/GetCoursesWithPagination", {
      params: {
        RowsOfPage: 4,
        Query: query,
      },
    });
  } else {
    return apiClient.get("/News", {
      params: {
        RowsOfPage: 4,
        Query: query,
      },
    });
  }
};

export const getCoursesTop = (count) => {
  return apiClient.get("Home/GetCoursesTop/", {
    params: {
      Count: count,
    },
  });
};

export const getCoursesWithPagination = ({
  rowsOfPage = null,
  pageNumber = null,
  courseLevelId = null,
  listTech = null,
  teacherId = null,
  query = null,
  costDown = null,
  costUp = null,
  startDate = null,
  endDate = null,
  sortingCol = null,
  sortType = null,
}) => {
  return apiClient.get("/Home/GetCoursesWithPagination", {
    params: {
      RowsOfPage: rowsOfPage,
      PageNumber: pageNumber,
      courseLevelId: courseLevelId,
      ListTech: listTech,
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

export const addCourseReserve = (courseId) => {
  return apiClient.post("/CourseReserve/ReserveAdd", {
    courseId,
  });
};

// DOESNT WORK
export const deleteCourseReserve = (courseId) => {
  return apiClient.delete("/CourseReserve", {
    data: {
      id: courseId,
    },
  });
};

export const addCourseFavorite = (courseId) => {
  return apiClient.post("/Course/AddCourseFavorite", {
    courseId,
  });
};

export const deleteCourseFavorite = (userFavoriteId) => {
  const formData = new FormData();
  formData.append("CourseFavoriteId", userFavoriteId);

  return apiClient.delete("/Course/DeleteCourseFavorite", {
    data: formData,
  });
};

export const addCourseLike = (CourseId) => {
  return apiClient.post("/Course/AddCourseLike", null, {
    params: { CourseId },
  });
};

export const deleteCourseLike = (userLikeId) => {
  const formData = new FormData();
  formData.append("CourseLikeId", userLikeId);

  return apiClient.delete("/Course/DeleteCourseLike", {
    data: formData,
  });
};

export const addCourseDislike = (CourseId) => {
  return apiClient.post("/Course/AddCourseDissLike", null, {
    params: { CourseId },
  });
};

export const deleteCourseDislike = (userDissLikeId) => {
  const formData = new FormData();
  formData.append("CourseDissLikeId", userDissLikeId);

  return apiClient.delete("/Course/DeleteCourseDissLike", {
    data: formData,
  });
};

export const setCourseRating = ({ ContentId, RateNumber }) => {
  return apiClient.post("/Course/SetCourseRating", null, {
    params: { CourseId: ContentId, RateNumber },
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

export const getTechnologies = () => {
  return apiClient.get("/Home/GetTechnologies");
};
