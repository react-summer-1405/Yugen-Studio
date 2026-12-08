import EditorRenderer from "@/common/components/EditorRenderer";
import DescriptionActions from "./components/DescriptionActions";
import AISummary from "@/common/components/ai-components/ai-summarize/AISummary";
import { useTranslation } from "react-i18next";
import ExpandableDescription from "./components/ExpandableDescription";

const DetailsDescription = ({
  description,
  isCourse,
  contentId,
  userRateNumber,
  rateMutation,
}) => {
  const { t } = useTranslation(["courses", "blogs"]);

  return (
    <section className="mt-10 flex flex-col gap-5">
      <AISummary
        key={contentId}
        description={description}
        title={t(
          isCourse
            ? "courses:details.descriptionTitle"
            : "blogs:details.descriptionTitle",
        )}
      />
      <ExpandableDescription>
        <div className="flex flex-col gap-7 text-base lg:text-lg text-justify">
          <EditorRenderer data={description} />
        </div>
      </ExpandableDescription>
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
