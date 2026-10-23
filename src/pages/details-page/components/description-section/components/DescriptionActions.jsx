import CopyPageLinkAction from "./CopyPageLinkAction";
import RatingAction from "./RatingAction";

const DescriptionActions = ({ contentType }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-6">
      <RatingAction />
      {!contentType === "blog" && <CopyPageLinkAction />}
    </div>
  );
};
export default DescriptionActions;
