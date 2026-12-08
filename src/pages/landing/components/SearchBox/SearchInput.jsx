import { Popover } from "radix-ui";
import SearchIcon from "../../../../common/svg/searchIcon.svg?react";
import { useEffect, useRef, useState } from "react";
import { useDebounce } from "../../../../hook/useDebounce";
import { useFilterParams } from "../../../../hook/useFilterParams";
import SearchResults from "./SearchResults";
import SearchTypeTabs from "./SearchTypeTabs";
import { useTranslation } from "react-i18next";

const Recommendation = ({ text, value = text, setFn }) => {
  return (
    <span
      onClick={() => setFn(value)}
      className="px-3 rounded-2xl h-fit border border-(--gray-400) cursor-pointer hover:bg-(--gray-400)/30"
    >
      {text}
    </span>
  );
};

const SearchInput = () => {
  const { t } = useTranslation("landing");
  const anchorRef = useRef(null);
  const { set, get, setMany } = useFilterParams();
  const variant = get("Variant") || "course";

  const [open, setOpen] = useState(false);
  const [inputValue, setInputValue] = useState("");
  const debouncedValue = useDebounce(inputValue);

  useEffect(() => {
    if (!open) {
      setMany([
        { key: "Variant", value: null },
        { key: "Query", value: null },
      ]);
      setInputValue("");
    }
  }, [debouncedValue, open]);

  const isValueEmpty = inputValue.trim();

  useEffect(() => {
    set({ key: "Query", value: debouncedValue });
  }, [debouncedValue]);

  return (
    <Popover.Root open={open} onOpenChange={setOpen}>
      <Popover.Anchor asChild>
        <div
          ref={anchorRef}
          className="h-18 w-full flex items-center rounded-3xl border-2 border-(--gray-400) bg-(--page-bg) px-1 transition-all focus-within:border-(--main-blue) relative"
        >
          <div
            className={`absolute bottom-20 flex transition-all duration-200 ${
              open
                ? "pointer-events-auto invisible-y-0 opacity-100"
                : "pointer-events-none translate-y-2 opacity-0"
            }`}
          >
            <SearchTypeTabs />
          </div>

          <input
            type="text"
            value={inputValue}
            onFocus={() => setOpen(true)}
            onClick={() => setOpen(true)}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder={t("search.placeholder")}
            className="h-full min-w-0 flex-1 bg-transparent px-4 text-lg text-(--text-primary) outline-none placeholder:text-(--text-secondary)"
          />

          <button
            type="button"
            onClick={() => setOpen(true)}
            className="flex size-15 shrink-0 cursor-pointer items-center justify-center rounded-3xl bg-(--main-blue)"
          >
            <SearchIcon className="size-1/2 text-(--white)" />
          </button>
        </div>
      </Popover.Anchor>

      <Popover.Portal>
        <Popover.Content
          align="center"
          sideOffset={8}
          avoidCollisions={false}
          onInteractOutside={(e) => {
            if (anchorRef.current?.contains(e.target)) {
              e.preventDefault();
            }
          }}
          onOpenAutoFocus={(e) => e.preventDefault()}
          onCloseAutoFocus={(e) => e.preventDefault()}
          className={`z-50 w-(--radix-popover-trigger-width) rounded-3xl border border-(--gray-400) bg-(--page-bg) p-5 shadow-xl outline-none search-box`}
        >
          {isValueEmpty && (
            <h3>
              <span className="bold text-lg">{t("search.resultsFor")} </span>
              <span dir="auto">«{inputValue}»</span>
            </h3>
          )}

          {!isValueEmpty && (
            <div className="flex gap-2 items-center">
              <h4 className="bold text-lg whitespace-nowrap">
                {t("search.suggestion")}
              </h4>
              <div className="flex gap-3 items-center flex-wrap">
                {variant === "course" && (
                  <>
                    <Recommendation text={"React"} setFn={setInputValue} />
                    <Recommendation text={"Tailwind"} setFn={setInputValue} />
                    <Recommendation text={"Angular"} setFn={setInputValue} />
                    <Recommendation text={"Next.js"} setFn={setInputValue} />
                  </>
                )}
                {variant === "blog" && (
                  <>
                    <Recommendation text={"DevOps"} setFn={setInputValue} />
                    <Recommendation text={"Grumman"} setFn={setInputValue} />
                    <Recommendation
                      text={"Programming"}
                      setFn={setInputValue}
                    />
                    <Recommendation
                      text={t("search.ai")}
                      value="هوش مصنوعی"
                      setFn={setInputValue}
                    />
                  </>
                )}
              </div>
            </div>
          )}

          {isValueEmpty && <SearchResults />}
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};
export default SearchInput;
