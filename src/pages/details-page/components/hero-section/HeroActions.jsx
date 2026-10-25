import ThumbsUp from "../../../../common/svg/thumbsUp.svg?react";
import LoadingSpinner from "../../../../common/svg/loadingSpinner.svg?react";
import { useState } from "react";

const ReactionBtn = ({
  reactionType,
  onClick,
  disabledCondition,
  isDislike = false,
}) => {
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabledCondition}
      className={`${isDislike ? "scale-y-[-1]" : ""} flex items-center justify-center size-15 shrink-0 rounded-full border cursor-pointer duration-150 ${reactionType ? "bg-(--main-blue) border-(--main-blue) text-white" : "border-(--gray-400) text-(--text-primary) hover:text-(--main-blue)"}`}
    >
      <ThumbsUp />
    </button>
  );
};

const HeroActions = ({ heroActions = {} }) => {
  const { reserve, favorite, reactions, copyPageLink } = heroActions;

  const [isLiked, setIsLiked] = useState(reactions?.isLiked ?? false);
  const [isDisliked, setIsDisliked] = useState(reactions?.isDisliked ?? false);

  const isReactionPending = reactions?.isPending ?? false;

  const handleLike = () => {
    if (isReactionPending) return;

    if (isLiked) {
      setIsLiked(false);
      reactions.removeLike({
        onError: () => setIsLiked(true),
      });
    } else {
      isDisliked && setIsDisliked(false);

      setIsLiked(true);
      reactions.addLike({
        onError: () => setIsLiked(false),
      });
    }
  };

  const handleDislike = () => {
    if (isReactionPending) return;

    if (isDisliked) {
      setIsDisliked(false);
      reactions.removeDislike({
        onError: () => setIsDisliked(true),
      });
    } else {
      isLiked && setIsLiked(false);

      setIsDisliked(true);
      reactions.addDislike({
        onError: () => setIsDisliked(false),
      });
    }
  };

  return (
    <div className="flex flex-wrap-reverse items-center gap-3 text-xl">
      {reserve && (
        <button
          type="button"
          disabled={reserve.isPending || reserve.isReserved || !reserve.onClick}
          onClick={reserve.onClick}
          className="w-full md:w-fit flex items-center justify-center gap-2 py-3.5 md:flex-1 rounded-full bg-(--main-blue) text-white cursor-pointer duration-100 hover:opacity-80 disabled:opacity-80 disabled:cursor-not-allowed"
        >
          {reserve.isPending ? (
            <LoadingSpinner className="size-6" />
          ) : (
            reserve.icon
          )}

          {reserve.isPending
            ? "در حال رزرو..."
            : reserve.isReserved
              ? "رزرو شده"
              : "رزرو دوره"}
        </button>
      )}

      {copyPageLink}

      {favorite && (
        <button
          type="button"
          disabled={favorite.isPending}
          onClick={favorite.onClick}
          className="flex items-center justify-center text-base md:text-xl gap-2 py-3.5 flex-2 rounded-full bg-(--action-bg) text-(--action-icon) cursor-pointer duration-100 hover:opacity-85 disabled:opacity-80 disabled:cursor-not-allowed"
        >
          {favorite.isPending ? (
            <LoadingSpinner className="size-6" />
          ) : (
            favorite.icon
          )}

          {favorite.isPending
            ? (favorite.pendingText ?? "در حال انجام...")
            : favorite.isFavorite
              ? "حذف از لیست موردعلاقه"
              : "اضافه به لیست موردعلاقه"}
        </button>
      )}

      {reactions && (
        <>
          <ReactionBtn
            reactionType={isLiked}
            onClick={handleLike}
            disabledCondition={isReactionPending}
          />
          <ReactionBtn
            reactionType={isDisliked}
            onClick={handleDislike}
            disabledCondition={isReactionPending}
            isDislike={true}
          />
        </>
      )}
    </div>
  );
};

export default HeroActions;
