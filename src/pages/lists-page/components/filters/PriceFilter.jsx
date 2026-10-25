import { Slider } from "radix-ui";
import FiltersContainer from "./FiltersContainer";
import MoneyIcon from "../../svg/moneyIcon.svg?react";
import { useState } from "react";
import { useFilterParams } from "../../../../hook/useFilterParams";
import { useTranslation } from "react-i18next";

const PriceFilter = () => {
  const { t, i18n } = useTranslation("common");
  const { setMany, get } = useFilterParams();
  const [priceRange, setPriceRange] = useState([
    Number(get("CostDown")) || 0,
    Number(get("CostUp")) || 10000000,
  ]);

  return (
    <FiltersContainer
      htmlFor={"rangeSlider"}
      label={t("filters.price.label")}
      Icon={MoneyIcon}
    >
      <div className="flex items-center justify-between gap-2 mt-3">
        <div className="flex items-center gap-2">
          <span className="text-(--text-secondary)">
            {t("filters.price.from")}
          </span>
          <span className="bold">{priceRange[0].toLocaleString()}</span>
        </div>

        <div className="flex items-center gap-2">
          <span className="text-(--text-secondary)">
            {t("filters.price.to")}
          </span>
          <span className="bold">{priceRange[1].toLocaleString()}</span>
        </div>
      </div>

      <Slider.Root
        id="rangeSlider"
        dir={i18n.language === "fa" ? "rtl" : "ltr"}
        className=" w-full h-9 relative flex items-center select-none"
        value={priceRange}
        onValueChange={setPriceRange}
        onValueCommit={() => {
          setMany([
            { key: "CostDown", value: priceRange[0] },
            { key: "CostUp", value: priceRange[1] },
          ]);
        }}
        min={0}
        max={10000000}
        step={10000}
        minStepsBetweenThumbs={10}
        preserveThumbOrder
      >
        <Slider.Track className="relative grow h-1.5 rounded-full bg-(--filter-inputs)">
          <Slider.Range className="absolute" />
        </Slider.Track>

        <Slider.Thumb className="block size-5 rounded-full bg-(--main-blue) cursor-grab active:cursor-grabbing outline-none focus-visible:ring-2 focus-visible:ring-(--main-blue)" />

        <Slider.Thumb className="block size-5 rounded-full bg-(--main-blue) cursor-grab active:cursor-grabbing outline-none focus-visible:ring-2 focus-visible:ring-(--main-blue)" />
      </Slider.Root>
    </FiltersContainer>
  );
};
export default PriceFilter;
