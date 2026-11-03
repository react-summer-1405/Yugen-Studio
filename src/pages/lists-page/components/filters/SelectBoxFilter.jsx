import { Select } from "radix-ui";
import ArrowIcon from "../../../../common/svg/arrowDown.svg?react";
import { useFilterParams } from "../../../../hook/useFilterParams";
import { useTranslation } from "react-i18next";

const SelectItems = ({ value, text }) => {
  return (
    <Select.Item
      value={value}
      className="px-3 py-2 text-sm rounded-lg cursor-pointer outline-none text-(--text-primary) data-highlighted:bg-(--filter-inputs)"
    >
      <Select.ItemText>{text}</Select.ItemText>
    </Select.Item>
  );
};

const SelectBoxFilter = ({
  id,
  placeholder,
  itemsList = [{ value: "", text: "" }],
  urlKeyName,
}) => {
  const { t } = useTranslation("common");
  const { set, get } = useFilterParams();
  return (
    <Select.Root
      dir="rtl"
      value={get(urlKeyName) || "all"}
      onValueChange={(value) => {
        set({ key: urlKeyName, value: value });
      }}
    >
      <Select.Trigger
        id={id}
        className="h-11 w-full flex items-center justify-between bg-(--filter-inputs) rounded-2xl px-4 text-sm sm:text-xs text-(--text-primary) outline-none cursor-pointer"
      >
        <Select.Value placeholder={placeholder} />
        <Select.Icon>
          <ArrowIcon className="size-3" />
        </Select.Icon>
      </Select.Trigger>

      <Select.Portal>
        <Select.Content
          position="popper"
          sideOffset={4}
          className="z-80 w-(--radix-select-trigger-width) max-h-100 overflow-y-auto bg-(--page-bg) rounded-2xl shadow-sm border border-(--gray-400) p-2"
        >
          <Select.Viewport>
            <SelectItems value={"all"} text={t("filters.select.none")} />
            {itemsList.map((el, index) => (
              <SelectItems key={index} value={el.value} text={el.text} />
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
};
export default SelectBoxFilter;
