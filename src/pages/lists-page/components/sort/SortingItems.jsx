import { useState } from "react";
import CancelIcon from "../../svg/cancelIcon.svg?react";

const SortingItems = ({ title, value, setSort, selected, direction = 'asc' }) => {
  // const isSelected = (selected.value + selected.type) === (value + direction);
  const isSelected = (selected.value == value) && (selected.type == direction);
  return (
    <button
      type="button"
      onClick={() => {
        setSort(isSelected ? "" : {value : value , type: direction});
      }}
      className={`h-10 lg:h-12 px-4 lg:px-5 test-base lg:text-lg flex items-center justify-center gap-3 rounded-full border cursor-pointer transition-all ${
        isSelected
          ? "border-(--sort-border) text-(--sort-border)"
          : "border-(--text-primary) text-(--text-primary) hover:border-(--sort-border)/90 hover:text-(--sort-border)/90"
      }`}
    >
      {isSelected && <CancelIcon className="size-4 lg:size-5" />}

      <span>{title}</span>
    </button>
  );
};
export default SortingItems;
