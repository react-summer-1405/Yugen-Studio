import apiClient from "../../api/apiClient";

export const getCourseComments = ({ CourseId }) => {
  return apiClient.get(`/Course/GetCourseCommnets/${CourseId}`);
};

export const getCourseCommentReplies = ({ CourseId, CommentId }) => {
  return apiClient.get(
    `/Course/GetCourseReplyCommnets/${CourseId}/${CommentId}`,
  );
};

export const addCourseComment = ({ CourseId, commentTitle, commentDesc }) => {
  const formData = new FormData();
  formData.append("CourseId", CourseId);
  formData.append("Title", commentTitle);
  formData.append("Describe", commentDesc);
  return apiClient.post("/Course/AddCommentCourse", formData);
};

export const addCourseCommentReply = ({
  CommentId,
  CourseId,
  commentTitle,
  commentDesc,
}) => {
  const formData = new FormData();
  formData.append("CommentId", CommentId);
  formData.append("CourseId", CourseId);
  formData.append("Title", commentTitle);
  formData.append("Describe", commentDesc);
  return apiClient.post("/Course/AddReplyCourseComment", formData);
};

export const addCourseCommentLike = (commentId) => {
  return apiClient.post("/Course/AddCourseCommentLike", null, {
    params: {
      CourseCommandId: commentId,
    },
  });
};

export const removeCourseCommentLike = (commentId) => {
  return apiClient.delete("/Course/DeleteCourseCommentLike", {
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

// doesnt exist in our api yet
// export const removeCourseCommentDislike = (commentId) => {
//   return apiClient.delete("/Course/RemoveCourseCommentDissLike", {
//     params: {
//       CourseCommandId: commentId,
//     },
//   });
// };
