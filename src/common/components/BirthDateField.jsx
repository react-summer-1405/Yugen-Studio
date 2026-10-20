import { useField } from "formik";
import { Popover } from "radix-ui";
import CalendarIcon from "../svg/calendar2.svg?react";
import { useState } from "react";
import * as Yup from "yup";
import { toGregorian } from "jalaali-js";

const birthDateSchema = Yup.object({
  day: Yup.number()
    .typeError("روز باید عدد باشد")
    .required("روز را وارد نکردید")
    .integer("عدد صحیح وارد کنید")
    .min(1, "نمیتوان عدد روز را کمتر از 1 وارد کرد")
    .max(31, "روز نمیتواند بیشتر از 31 باشد"),
  month: Yup.number()
    .typeError("ماه باید عدد باشد")
    .required("ماه را وارد نکردید")
    .integer("عدد صحیح وارد کنید")
    .min(1, "نمیتوان عدد ماه را کمتر از 1 وارد کرد")
    .max(12, "ماه نمیتواند بیشتر از 12 باشد"),
  year: Yup.number()
    .typeError("سال باید عدد باشد")
    .required("سال را وارد نکردید")
    .integer("عدد صحیح وارد کنید")
    .min(1300, "نمیتوان عدد سال را کمتر از 1300 وارد کرد")
    .max(1405, "سال نمیتواند بیشتر از 1405 باشد"),
});

const inputField = [
  { name: "day", label: "روز", maxLength: 2 },
  { name: "month", label: "ماه", maxLength: 2 },
  { name: "year", label: "سال", maxLength: 4 },
];

const BirthDateField = ({ name }) => {
  const [field, meta, helpers] = useField(name);
  const [error, setError] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const handleConfirm = async () => {
    try {
      await birthDateSchema.validate(dateParts);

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
        className="w-full rounded-full flex items-center justify-between gap-2 border border-(--input-border) px-5 py-3.5 text-right cursor-pointer text-(--input-placeholder)"
      >
        <span>
          {field.value
            ? field.value.toLocaleDateString("fa-IR-u-ca-persian")
            : "انتخاب تاریخ تولد"}
        </span>
        <CalendarIcon className="size-6" />
      </Popover.Trigger>

      <Popover.Portal>
        <Popover.Content
          align="start"
          sideOffset={2}
          className="p-4 shadow-lg z-50 rounded-2xl border border-(--input-border) bg-(--page-bg)"
        >
          <div className="grid grid-cols-3 gap-3">
            {inputField.map((item) => (
              <label
                key={item.label}
                className="flex flex-col gap-2 text-center col-span-1"
              >
                <span className="text-sm text-(--text-secondary)">
                  {item.label}
                </span>
                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={item.maxLength}
                  placeholder={item.label}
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
            تأیید تاریخ
          </button>
        </Popover.Content>
      </Popover.Portal>
    </Popover.Root>
  );
};

export default BirthDateField;
