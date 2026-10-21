import apiClient from "../../api/apiClient";

export const getCourseComments = ({ CourseId }) => {
  return apiClient.get(`/Course/GetCourseCommnets/${CourseId}`);
};

export const getCourseCommentReplies = ({ CourseId, CommentId }) => {
  return apiClient.get(
    `/Course/GetCourseReplyCommnets/${CourseId}/${CommentId}`,
  );
};

export const addCourseComment = (commentData) => {
  return apiClient.post("/Course/AddCommentCourse", commentData);
};

export const addCourseCommentLike = (commentId) => {
  return apiClient.post("/Course/AddCourseCommentLike", null, {
    params: {
      CourseCommandId: commentId,
    },
  });
};

export const removeCourseCommentLike = (commentId) => {
  return apiClient.delete("/Course/DeleteCourseCommentLike", null, {
    params: {
      CourseCommandId: commentId,
    },
  });
};

export const addCourseCommentDislike = (commentId) => {
  return apiClient.post("/Course/AddCourseCommentDissLike", null, {
    params: {
      CourseCommandId: commentId,
    },
  });
};

export const removeCourseCommentDislike = (commentId) => {
  return apiClient.delete("/Course/RemoveCourseCommentDissLike", null, {
    params: {
      CourseCommandId: commentId,
    },
  });
};
