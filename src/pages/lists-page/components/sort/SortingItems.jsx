import { useState } from "react";
import CancelIcon from "../../svg/cancelIcon.svg?react";

const SortingItems = ({ title, value, setSort, selected }) => {
  const isSelected = selected === value;
  return (
    <button
      type="button"
      onClick={() => {
        setSort(isSelected ? "" : value);
      }}
      className={`h-12 px-5 text-lg flex items-center justify-center gap-3 rounded-full border cursor-pointer transition-all ${
        isSelected
          ? "border-(--sort-border) text-(--sort-border)"
          : "border-(--text-primary) text-(--text-primary) hover:border-(--sort-border)/90 hover:text-(--sort-border)/90"
      }`}
    >
      {isSelected && <CancelIcon className="size-5" />}

      <span>{title}</span>
    </button>
  );
};
export default SortingItems;
