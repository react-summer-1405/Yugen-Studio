import apiClient from "../../api/apiClient";

export const getNewsComments = ({ NewsId }) => {
  return apiClient.get("/Course/GetCourseCommnets/", {
    params: {
      NewsId,
    },
  });
};

export const getNewsCommentsReplies = (CommentId) => {
  return apiClient.get("/Course/GetCourseCommnets/", {
    params: {
      Id: CommentId,
    },
  });
};

export const addNewsCommentLike = ({ CommentId }) => {
  return apiClient.post(`/News/CommentLike/${CommentId}`, null, {
    params: {
      LikeType: true, // test to see what this means
      CommentId,
    },
  });
};
