import ThumbsUp from "../../../svg/thumbsUp.svg?react";
import { useMutation } from "@tanstack/react-query";
import {
  addCourseCommentLike,
  removeCourseCommentLike,
} from "../../../../core/services/comments/comments.service";
import { useState } from "react";

const CommentReactions = ({ commentInfo }) => {
  const reactionButtonBaseStyle =
    "flex items-center gap-1 size-fit group duration-100 cursor-pointer p-1 rounded-full";
  const reactionIconBaseStyle = "size-6 duration-100";

  const [isLiked, setIsLiked] = useState(
    commentInfo?.currentUserIsLike ?? false,
  );
  const [likeCount, setLikeCount] = useState(commentInfo?.likeCount ?? 0);

  const { mutate: addLike, isPending: isLikePending } = useMutation({
    mutationFn: addCourseCommentLike,
    onError: () => {
      setIsLiked(false);
      setLikeCount((prev) => prev - 1);
    },
  });

  const { mutate: removeLike, isPending: isRemoveLikePending } = useMutation({
    mutationFn: removeCourseCommentLike,
    onError: () => {
      setIsLiked(true);
      setLikeCount((prev) => prev + 1);
    },
  });

  const handleLike = () => {
    if (isLikePending || isLiked) return;

    setIsLiked(true);
    setLikeCount((prev) => prev + 1);

    addLike(commentInfo.id);
  };

  return (
    <div className="mt-2 flex shrink-0 items-center gap-3">
      <button
        type="button"
        onClick={handleLike}
        className={`${reactionButtonBaseStyle} ${isLiked ? "text-(--main-blue) bg-(--main-blue)/20" : "hover:text-(--main-blue)"}`}
      >
        <ThumbsUp
          className={`${reactionIconBaseStyle} ${isLiked ? "fill-(--main-blue)/30" : "group-hover:fill-(--main-blue)/30"}`}
        />
        <span>{likeCount}</span>
      </button>

      <button type="button" className={reactionButtonBaseStyle}>
        <ThumbsUp className={`${reactionIconBaseStyle} scale-y-[-1]`} />
        <span>{commentInfo.disslikeCount ?? 0}</span>
      </button>
    </div>
  );
};

export default CommentReactions;
