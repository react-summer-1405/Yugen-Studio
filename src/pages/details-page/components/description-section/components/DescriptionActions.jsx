import CopyPageLinkAction from "./CopyPageLinkAction";
import RatingAction from "./RatingAction";

const DescriptionActions = ({ isCourse }) => {
  return (
    <div className="flex flex-col md:flex-row md:items-center gap-6">
      <RatingAction />
      <CopyPageLinkAction isCourse={isCourse} />
    </div>
  );
};
export default DescriptionActions;
