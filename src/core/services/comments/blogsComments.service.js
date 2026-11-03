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

export const addBlogCommentLike = (CommentId) => {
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

//  ================================= FIX (doesnt work) ====================================

export const addBlogComment = ({ newsId, title, describe, userId }) => {
  return apiClient.post("/News/CreateNewsComment", null, {
    newsId,
    title,
    describe,
    userId,
  });
};

export const addBlogCommentReply = ({
  newsId,
  parentId,
  title,
  describe,
  userId,
}) => {
  return apiClient.post("/News/CreateNewsReplyComment", null, {
    newsId,
    parentId,
    title,
    describe,
    userId,
  });
};
