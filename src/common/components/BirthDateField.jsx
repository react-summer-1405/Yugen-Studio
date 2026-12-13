import { useTranslation } from "react-i18next";
import { useField } from "formik";
import { Popover } from "radix-ui";
import CalendarIcon from "../svg/calendar2.svg?react";
import { useState } from "react";
import * as Yup from "yup";
import { toGregorian } from "jalaali-js";

const getBirthDateSchema = (t) =>
  Yup.object({
    day: Yup.number()
      .typeError(t("birthDate.dayNumber"))
      .required(t("birthDate.dayRequired"))
      .integer(t("birthDate.integerRequired"))
      .min(1, t("birthDate.dayMin"))
      .max(31, t("birthDate.dayMax")),
    month: Yup.number()
      .typeError(t("birthDate.monthNumber"))
      .required(t("birthDate.monthRequired"))
      .integer(t("birthDate.integerRequired"))
      .min(1, t("birthDate.monthMin"))
      .max(12, t("birthDate.monthMax")),
    year: Yup.number()
      .typeError(t("birthDate.yearNumber"))
      .required(t("birthDate.yearRequired"))
      .integer(t("birthDate.integerRequired"))
      .min(1300, t("birthDate.yearMin"))
      .max(1405, t("birthDate.yearMax")),
  });

const inputField = [
  { name: "day", label: "birthDate.day", maxLength: 2 },
  { name: "month", label: "birthDate.month", maxLength: 2 },
  { name: "year", label: "birthDate.year", maxLength: 4 },
];

const BirthDateField = ({ name }) => {
  const { t, i18n } = useTranslation("common");
  const [field, helpers] = useField(name);
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const handleConfirm = async () => {
    try {
      await getBirthDateSchema(t).validate(dateParts);

      const { year, month, day } = dateParts;
      const { gy, gm, gd } = toGregorian(+year, +month, +day);

      helpers.setValue(new Date(gy, gm - 1, gd));

      setError("");
      setIsOpen(false);
    } catch (error) {
      setError(error.message);
    }
  };

  const [dateParts, setDateParts] = useState({
    day: "",
    month: "",
    year: "",
  });

  return (
    <Popover.Root open={isOpen} onOpenChange={setIsOpen}>
      <Popover.Trigger
        type="button"
        id={field.name}
        className="w-full rounded-full flex items-center justify-between gap-2 border border-(--input-border) px-5 py-3.5 text-start cursor-pointer text-(--input-placeholder)"
      >
        <span>
          {field.value
            ? field.value.toLocaleDateString(
                i18n.resolvedLanguage === "fa" ? "fa-IR-u-ca-persian" : "en-US",
              )
            : t("birthDate.selectBirthDate")}
        </span>
        <CalendarIcon className="size-6" />
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={2}
          className="p-4 shadow-lg z-50 rounded-2xl border border-(--input-border) bg-(--page-bg)"
        >
          <p className="mb-3 text-xs text-(--text-secondary)">
            {t("birthDate.persianCalendar")}
          </p>
          <div className="grid grid-cols-3 gap-3">
            {inputField.map((item) => (
              <label
                key={item.name}
                className="flex flex-col gap-2 text-center col-span-1"
              >
                <span className="text-sm text-(--text-secondary)">
                  {t(item.label)}
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={item.maxLength}
                  placeholder={t(item.label)}
                  value={dateParts[item.name]}
                  onChange={(e) => {
                    setDateParts((prev) => ({
                      ...prev,
                      [item.name]: e.target.value,
                    }));
                  }}
                  className="w-20 rounded-xl border border-(--input-border) bg-transparent p-3 text-center outline-none focus:border-(--main-blue)"
                />
              </label>
            ))}
          </div>

          {error && <p className="mt-3 text-xs text-(--error-text)">{error}</p>}

          <button
            type="button"
            onClick={handleConfirm}
            className="mt-4 w-full rounded-xl bg-(--main-blue) py-3 text-sm text-(--white) cursor-pointer"
          >
            {t("birthDate.confirmDate")}
          </button>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default BirthDateField;
