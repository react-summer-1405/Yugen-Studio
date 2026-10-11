import { Select } from "radix-ui";
import ArrowIcon from "../../../../common/svg/arrowDown.svg?react";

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

const SelectBoxFilter = ({ id, placeholder, itemsList = [] }) => {
  return (
    <Select.Root
      dir="rtl"
      onValueChange={(value) => {
        console.log(value);
      }}
    >
      <Select.Trigger
        id={id}
        className="h-11 w-full flex items-center justify-between bg-(--filter-inputs) rounded-2xl px-4 text-xs text-(--text-primary) outline-none cursor-pointer"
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
          className="w-(--radix-select-trigger-width) bg-(--page-bg) rounded-2xl shadow-sm border border-(--gray-400) p-2"
        >
          <Select.Viewport>
            <SelectItems value={""} text={"هیچکدام"} />
            {itemsList.map((el, index) => (
              <SelectItems value={el.value} text={el.text} />
            ))}
          </Select.Viewport>
        </Select.Content>
      </Select.Portal>
    </Select.Root>
  );
};
export default SelectBoxFilter;
