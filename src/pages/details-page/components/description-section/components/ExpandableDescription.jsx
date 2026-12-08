import { useEffect, useRef, useState } from "react";
import { ChevronDown } from "lucide-react";
import { useTranslation } from "react-i18next";

const ExpandableDescription = ({ children }) => {
  const [isExpanded, setIsExpanded] = useState(false);
  const [descLength, setdescLength] = useState(0);
  const { t } = useTranslation("common");

  const contentRef = useRef(null);

  useEffect(() => {
    const maxDescLength = contentRef?.current?.innerText?.length;
    setdescLength(maxDescLength);
  }, []);

  const [maxHeight, setMaxHeight] = useState(480);
  const handleToggle = () => {
    const contentHeight = contentRef.current?.scrollHeight;

    setMaxHeight(isExpanded ? 480 : contentHeight);

    setIsExpanded((prev) => !prev);
  };

  return (
    <div
      style={{ maxHeight: `${maxHeight}px` }}
      className="relative w-full overflow-hidden transition-[max-height] duration-500 ease-in-out"
    >
      <div ref={contentRef} className="pb-24">
        {children}
      </div>
      <div
        className={`absolute inset-x-0 bottom-0 h-32 pointer-events-none bg-linear-to-t from-(--page-bg) from-50% to-transparent transition-opacity duration-300 ${
          isExpanded ? "opacity-0" : "opacity-100"
        } ${descLength < 400 ? "hidden" : ""}`}
      />
      <div className={`absolute inset-x-0 bottom-0 z-10 flex justify-center pb-3 ${descLength < 400 ? "hidden" : ""}`}>
        <button
          type="button"
          onClick={handleToggle}
          className={`flex items-center gap-2 text-sm font-semibold text-(--main-blue) cursor-pointer hover:opacity-75 transition-opacity`}
        >
          <span>{t(isExpanded ? "buttons.viewLess" : "buttons.viewMore")}</span>
          <ChevronDown
            className={`size-4 transition-transform duration-300 ${
              isExpanded ? "rotate-180" : ""
            }`}
          />
        </button>
      </div>
    </div>
  );
};

export default ExpandableDescription;
