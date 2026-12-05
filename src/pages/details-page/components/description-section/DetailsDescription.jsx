import EditorRenderer from "@/common/components/EditorRenderer";
import DescriptionActions from "./components/DescriptionActions";

const DetailsDescription = ({
  description,
  isCourse,
  contentId,
  userRateNumber,
  rateMutation,
}) => {
  console.log("description:", description);
  return (
    <section dir="rtl" className="mt-10 flex flex-col gap-5">
      <h2 className="text-xl bold text-(--text-secondary)">توضیحات دوره</h2>
      <div className="flex flex-col gap-7 text-base lg:text-lg text-justify">
        <EditorRenderer data={description} />
      </div>
      <DescriptionActions
        isCourse={isCourse}
        contentId={contentId}
        userRateNumber={userRateNumber}
        rateMutation={rateMutation}
      />
    </section>
  );
};

export default DetailsDescription;
