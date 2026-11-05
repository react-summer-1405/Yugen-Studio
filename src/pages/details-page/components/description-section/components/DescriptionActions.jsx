import CopyPageLinkAction from "./CopyPageLinkAction";
import RatingAction from "./RatingAction";

const DescriptionActions = ({
  contentId,
  isCourse,
  userRateNumber,
  rateMutation,
}) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-6">
      <RatingAction
        contentId={contentId}
        userRateNumber={userRateNumber}
        rateMutation={rateMutation}
      />
      <CopyPageLinkAction isCourse={isCourse} />
    </div>
  );
};
export default DescriptionActions;
