import FormField from "@/common/components/form-fields/FormField";

const SecurityField = ({
  label,
  desc,
  fieldName,
  dataType,
  placeholder,
  Icon,
}) => {
  return (
    <div className="flex flex-col sm:flex-row justify-between gap-2 rounded-2xl border border-(--student-border) p-4 sm:p-6">
      <div>
        <label
          htmlFor="recoveryEmail"
          className="bold block mb-2 text-(--text-primary)"
        >
          {label}
        </label>
        <p className="text-sm text-(--text-secondary)">{desc}</p>
      </div>
      <div className="w-full sm:w-1/2 2xl:w-1/3">
        <FormField
          name={fieldName}
          type={dataType}
          placeholder={placeholder}
          dir="ltr"
          addClass="placeholder:text-(--input-placeholder)/70 bg-(--gray-400)/20 indent-8 pt-4.25"
        >
          <span className="text-(--main-blue) absolute left-4 top-1/2 -translate-y-1/2 ">
            {Icon && <Icon className="size-6" />}
          </span>
        </FormField>
      </div>
    </div>
  );
};
export default SecurityField;
