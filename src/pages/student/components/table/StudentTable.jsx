import { tableFeatures, useTable } from "@tanstack/react-table";
import { useTranslation } from "react-i18next";

const features = tableFeatures({});

const StudentTable = ({
  data = [],
  columns = [],
  isLoading = false,
  skeletonRows = 3,
  isPlaceholderData,
}) => {
  const { t, i18n } = useTranslation("student");
  
  const isPersian = i18n.language === "fa";

  const table = useTable({
    features,
    data,
    columns,
  });

  return (
    <div
       dir={isPersian ? "rtl" : "ltr"}
      className={`w-full min-w-0 overflow-x-auto rounded-xl border shadow-md sm:shadow-none border-(--gray-400) sm:border-0 transition-all ${
        isPlaceholderData ? "opacity-80 scale-[0.99] animate-pulse" : ""
      }`}
    >
      <table className="w-full min-w-180 border-separate border-spacing-0 text-right text-base">
        <thead>
          <tr>
            {table.getHeaderGroups()[0]?.headers.map((header) => (
              <th
                key={header.id}
                className="px-3 py-3 bold text-(--text-secondary) whitespace-nowrap bg-(--table-th-bg) first:rounded-r-xl last:rounded-l-xl text-start"
              >
                {!header.isPlaceholder && <table.FlexRender header={header} />}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {isLoading &&
            [...Array(skeletonRows)].map((_, index) => (
              <tr key={index}>
                {columns.map((_, colIndex) => (
                  <td key={colIndex} className="px-3 py-4">
                    <div className="h-5 w-full max-w-32 rounded-lg bg-(--skeleton-bg) animate-pulse" />
                  </td>
                ))}
              </tr>
            ))}
          {!isLoading && table.getRowModel().rows.length === 0 && (
            <tr>
              <td colSpan={columns.length} className="py-10 text-center">
                {t("table.empty")}
              </td>
            </tr>
          )}
          {!isLoading &&
            table.getRowModel().rows.map((row) => (
              <tr key={row.id} className="last:[&>td]:border-b-0">
                {row.getAllCells().map((cell) => (
                  <td
                    key={cell.id}
                    className="px-3 py-4 border-b border-(--student-scroll-thumb) sm:border-0 text-md text-start"
                  >
                    <table.FlexRender cell={cell} />
                  </td>
                ))}
              </tr>
            ))}
        </tbody>
      </table>
    </div>
  );
};
export default StudentTable;
