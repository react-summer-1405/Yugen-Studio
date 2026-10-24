import apiClient from "../../api/apiClient";

export const getBlogComments = (NewsId) => {
  return apiClient.get("/News/GetNewsComments", {
    params: {
      NewsId,
    },
  });
};

export const getBlogCommentsReplies = (CommentId) => {
  return apiClient.get("/News/GetRepliesComments", {
    params: {
      Id: CommentId,
    },
  });
};

export const addBlogCommentLike = ({ CommentId }) => {
  return apiClient.post(`/News/CommentLike/${CommentId}`, null, {
    params: {
      LikeType: true, // test to see what this means
      CommentId,
    },
  });
};

export const removeBlogCommentLike = (deleteEntityId) => {
  return apiClient.delete("/News/DeleteCommentLikeNews", {
    data: {
      deleteEntityId,
    },
  });
};

export const addBlogComment = ({ newsId, title, describe, userId }) => {
  return apiClient.post("/News/CreateNewsComment", null, {
    params: {
      newsId,
      title,
      describe,
      userId,
    },
  });
};
