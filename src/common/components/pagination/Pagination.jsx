import ResponsivePagination from "react-responsive-pagination";
import ArrowLeft from "../../svg/arrowLeft.svg?react";
import { useFilterParams } from "../../../hook/useFilterParams";

const Pagination = ({ totalCount, rowOfPage , mt='mt-15'}) => {
  const pageCount = Math.ceil(totalCount / rowOfPage);
  const { setPagination, get } = useFilterParams();
  if (pageCount <= 1) return <></>;
  return (
    <div className={`flex justify-center w-full ${mt}`} dir="ltr">
      <ResponsivePagination
        total={pageCount}
        current={Number(get("PageNumber")) || 1}
        onPageChange={(page) => {
          setPagination({ key: "PageNumber", value: page });
        }}
        maxWidth={500}
        previousLabel={<ArrowLeft className="size-4" />}
        nextLabel={<ArrowLeft className="size-4 rotate-y-180" />}
        containerClassName="w-fit max-w-100 h-12 flex  items-center justify-center rounded-2xl overflow-hidden bg-(--filter-inputs) bold"
        pageItemClassName="flex w-10 h-12 items-center justify-center rounded-lg transition-colors duration-200"
        activeItemClassName="bg-(--main-blue) text-(--white)"
        inactiveItemClassName="hover:bg-(--main-blue)/20"
        disabledItemClassName="pointer-events-none text-(--text-muted)"
        navClassName="w-12! rounded-none hover:bg-(--main-blue)/10!"
        pageLinkClassName="flex size-full items-center justify-center rounded-lg text-base font-semibold cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-(--main-blue)"
      />
    </div>
  );
};
export default Pagination;
