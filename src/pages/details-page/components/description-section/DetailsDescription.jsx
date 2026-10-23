import DescriptionActions from "./components/DescriptionActions";

const DetailsDescription = ({ description, contentType }) => {
  return (
    <section dir="rtl" className="mt-10 flex flex-col gap-5">
      <h2 className="text-xl bold text-(--text-secondary)">توضیحات دوره</h2>
      <div className="flex flex-col gap-7 text-base lg:text-lg text-justify">
        {description}
      </div>
      <DescriptionActions contentType={contentType} />
    </section>
  );
};

export default DetailsDescription;
