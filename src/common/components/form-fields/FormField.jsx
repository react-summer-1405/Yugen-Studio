import { ErrorMessage, Field } from "formik";

const FormField = ({ name, type = "text", placeholder, label, children }) => {
  return (
    <div className="text-[16px]">
      {label && (
        <label
          htmlFor={name}
          className="w-fit font-semibold block mb-3 text-(--text-primary)"
        >
          {label}
        </label>
      )}
      <div className="flex gap-2 text-(--text-primary) relative">
        <Field
          dir="rtl"
          id={name}
          name={name}
          type={type}
          placeholder={placeholder}
          className="size-full rounded-full px-5 py-3.5 outline-none border border-(--input-border) bg-transparent focus:border-(--main-blue) placeholder:text-(--input-placeholder) transition-colors"
        />
        {children}
      </div>
      <ErrorMessage
        name={name}
        component="p"
        className="mt-1 px-3 text-(--error-text)"
      />
    </div>
  );
};
export default FormField;
