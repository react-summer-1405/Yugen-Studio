import ThumbsUp from "../../../svg/thumbsUp.svg?react";

const CommentReactions = ({ commentInfo }) => {
  const reactionButtonBaseStyle =
    "flex items-center gap-1 size-fit group hover:text-(--main-blue) duration-100 cursor-pointer";

  const reactionIconBaseStyle =
    "size-6 group-hover:fill-(--main-blue)/30 duration-100";

  return (
    <div className="mt-2 flex gap-3 shrink-0 items-center">
      <button type="button" className={reactionButtonBaseStyle}>
        <ThumbsUp className={reactionIconBaseStyle} />
        <span>{commentInfo.likeCount ?? 0}</span>
      </button>
      <button type="button" className={reactionButtonBaseStyle}>
        <ThumbsUp className={`${reactionIconBaseStyle} scale-y-[-1]`} />
        <span>{commentInfo.disslikeCount ?? 0}</span>
      </button>
    </div>
  );
};
export default CommentReactions;
