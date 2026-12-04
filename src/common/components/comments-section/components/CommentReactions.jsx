import ThumbsUp from "../../../svg/thumbsUp.svg?react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useContext, useState } from "react";
import { CommentsContext } from "../context/CommentsContext";

const CommentReactions = ({ commentInfo, readOnly = false }) => {
  const {
    isCourse,
    commentsQueryKey,
    addCommentLikeFn,
    removeCommentLikeFn,
    getRemoveLikeId,
    addCommentDislikeFn,
    // removeCommentDislikeFn,
  } = readOnly ? {} : useContext(CommentsContext);

  const reactionButtonBaseStyle =
    "flex items-center gap-1 size-fit group duration-100 cursor-pointer p-1.5 rounded-full hover:scale-110";
  const reactionIconBaseStyle = "size-6 duration-100";

  const [isLiked, setIsLiked] = useState(
    commentInfo?.currentUserIsLike ?? false,
  );
  const [likeCount, setLikeCount] = useState(commentInfo?.likeCount ?? 0);

  const [isDisliked, setIsDisliked] = useState(
    commentInfo?.currentUserIsDissLike ?? false,
  );
  const [dislikeCount, setDislikeCount] = useState(
    commentInfo?.disslikeCount ?? 0,
  );

  const queryClient = useQueryClient();

  const { mutate: addLike, isPending: isLikePending } = useMutation({
    mutationFn: addCommentLikeFn,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: commentsQueryKey,
      });
    },
    onError: () => {
      setIsLiked(false);
      setLikeCount((prev) => prev - 1);
    },
  });

  const { mutate: removeLike, isPending: isRemoveLikePending } = useMutation({
    mutationFn: removeCommentLikeFn,
    onSuccess: () =>
      queryClient.invalidateQueries({
        queryKey: commentsQueryKey,
      }),
    onError: () => {
      setIsLiked(true);
      setLikeCount((prev) => prev + 1);
    },
  });

  const { mutate: addDislike, isPending: isDislikePending } = useMutation({
    mutationFn: addCommentDislikeFn,
    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: commentsQueryKey,
      });
    },
    onError: () => {
      setIsDisliked(false);
      setDislikeCount((prev) => prev - 1);
    },
  });

  // const { mutate: removeDislike, isPending: isRemoveDislikePending } =
  //   useMutation({
  //     mutationFn: removeCommentDislikeFn,
  //     onError: () => {
  //       setIsDisliked(true);
  //       setDislikeCount((prev) => prev + 1);
  //     },
  //   });

  const isReactionPending =
    isLikePending || isRemoveLikePending || isDislikePending;
  // || isRemoveDislikePending;

  const likeId = readOnly ? null : getRemoveLikeId(commentInfo);

  const handleLike = () => {
    if (isReactionPending) return;

    if (isDisliked) {
      setIsDisliked(false);
      setDislikeCount((prev) => prev - 1);

      // removeDislike(commentInfo.id);
    }

    if (isLiked) {
      setIsLiked(false);
      setLikeCount((prev) => prev - 1);
      removeLike(likeId);
    } else {
      setIsLiked(true);
      setLikeCount((prev) => prev + 1);

      addLike(commentInfo.id);
    }
  };

  const handleDislike = () => {
    if (isReactionPending) return;

    if (isLiked) {
      setIsLiked(false);
      setLikeCount((prev) => prev - 1);

      // removeLike(likeId);
    }

    if (isDisliked) {
      setIsDisliked(false);
      setDislikeCount((prev) => prev - 1);
      // removeDislike(commentInfo.id);
      console.log("removed dislike");
    } else {
      setIsDisliked(true);
      setDislikeCount((prev) => prev + 1);

      isCourse && addDislike(commentInfo.id);
      console.log("disliked");
    }
  };

  return (
    <div
      className={`flex items-center gap-0.5 ${
        readOnly ? "pointer-events-none" : ""
      }`}
    >
      <button
        type="button"
        onClick={handleLike}
        disabled={readOnly || isReactionPending}
        className={`${reactionButtonBaseStyle} ${isLiked ? "text-(--main-blue) bg-(--main-blue)/15" : "hover:text-(--main-blue)"}`}
      >
        <ThumbsUp
          className={`${reactionIconBaseStyle} ${isLiked ? "fill-(--main-blue)/30" : "group-hover:fill-(--main-blue)/30"}`}
        />
        <span>{likeCount}</span>
      </button>

      <button
        type="button"
        onClick={handleDislike}
        disabled={readOnly || isReactionPending}
        className={`${reactionButtonBaseStyle} ${isDisliked ? "text-(--main-red) bg-(--main-red)/15" : "hover:text-(--main-red)"}`}
      >
        <ThumbsUp
          className={`${reactionIconBaseStyle} ${isDisliked ? "fill-(--main-red)/30" : "group-hover:fill-(--main-red)/30"} scale-y-[-1]`}
        />
        <span>{dislikeCount}</span>
      </button>
    </div>
  );
};

export default CommentReactions;
