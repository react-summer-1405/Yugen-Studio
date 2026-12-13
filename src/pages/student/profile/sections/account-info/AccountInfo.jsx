import { useTranslation } from "react-i18next";
import { ErrorMessage, Field, Form, Formik } from "formik";
import FormField from "../../../../../common/components/form-fields/FormField";
import SubmitBtn from "../../../components/SubmitBtn";
import * as Yup from "yup";
import BirthDateField from "../../../../../common/components/BirthDateField";
import { useSelector } from "react-redux";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";
import { updateUser } from "../../../../../core/services/user/user.service";
import { useUserDetails } from "@/hook/useUserDetails";
import { UserRound, UserX } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";

const getValidationSchema = (t) =>
  Yup.object({
    fName: Yup.string()
      .trim()
      .required(t("profile.validation.firstNameRequired"))
      .min(3, t("profile.validation.firstNameMin"))
      .max(50, t("profile.validation.firstNameMax")),

    lName: Yup.string()
      .trim()
      .required(t("profile.validation.lastNameRequired"))
      .min(2, t("profile.validation.lastNameMin"))
      .max(50, t("profile.validation.lastNameMax")),

    userAbout: Yup.string().max(1050, t("profile.validation.bioMax")),

    phoneNumber: Yup.string()
      .required(t("auth:validation.phonePlaceholder"))
      .matches(/^09\d{9}$/, t("auth:validation.invalidPhone")),

    nationalCode: Yup.string().matches(/^\d{10}$/, {
      message: t("profile.validation.nationalIdLength"),
      excludeEmptyString: true,
    }),

    birthDay: Yup.date()
      .required(t("profile.validation.birthDateRequired"))
      .nullable()
      .max(new Date(), t("profile.validation.invalidDate")),

    gender: Yup.boolean()
      .typeError(t("profile.validation.invalidGender"))
      .required(t("profile.validation.genderRequired")),

    gmail: Yup.string()
      .required(t("auth:validation.emailRequired"))
      .trim()
      .email(t("profile.validation.invalidEmail")),

    homeAdderess: Yup.string()
      .trim()
      .max(250, t("profile.validation.addressMax")),
  });

const AccountInfo = () => {
  const { t } = useTranslation(["student", "auth"]);
  const userId = useSelector((state) => state.auth.userId);

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: updateUser,

    onSuccess: () => {
      toast.success(t("profile.accountInfo.updated"), {
        icon: toastIcon(UserRound),
      });

      queryClient.invalidateQueries({
        queryKey: ["user", "details"],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || t("profile.accountInfo.updateError"),
        {
          icon: toastIcon(UserX),
        },
      );
    },
  });

  const { data } = useUserDetails();

  return (
    <Formik
      enableReinitialize
      initialValues={{
        id: userId,
        fName: data?.fName ?? "",
        lName: data?.lName ?? "",
        userAbout: data?.userAbout ?? "",
        homeAdderess: data?.homeAdderess ?? "",
        nationalCode: data?.nationalCode ?? "",
        birthDay: data?.birthDay ? new Date(data.birthDay) : null,
        gender: data?.gender == null ? "" : String(data.gender),
        gmail: data?.gmail ?? "",
        phoneNumber: data?.phoneNumber ?? "",
      }}
      onSubmit={(value) => {
        if (!userId) {
          toast.error(t("profile.accountInfo.missingUserId"), {
            icon: toastIcon(UserX),
          });
          return;
        }

        mutate({
          ...value,
          gender: value.gender === "true",
        });
      }}
      validationSchema={getValidationSchema(t)}
    >
      {({ dirty }) => (
        <Form>
          <section className="w-full xl:w-[70%] max-w-300 grid grid-cols-12 gap-4 sm:gap-7">
            <div className="col-span-full sm:col-span-6">
              <FormField
                name={"fName"}
                placeholder={t("profile.validation.firstNameRequired")}
                label={t("profile.accountInfo.firstName")}
              />
            </div>
            <div className="col-span-full sm:col-span-6">
              <FormField
                name={"lName"}
                placeholder={t("profile.validation.lastNameRequired")}
                label={t("profile.accountInfo.lastName")}
              />
            </div>
            <div className="col-span-full">
              <FormField
                name={"userAbout"}
                placeholder={t("profile.accountInfo.bioPlaceholder")}
                label={t("profile.accountInfo.bio")}
                as="textarea"
                maxLength={1050}
                addClass={"h-50 rounded-[24px]! resize-none"}
              />
            </div>
            <div className="col-span-full sm:col-span-6">
              <FormField
                name={"phoneNumber"}
                dir="ltr"
                placeholder={t("auth:validation.phonePlaceholder")}
                label={t("auth:register.complete.phone")}
              />
            </div>
            <div className="col-span-full sm:col-span-6">
              <FormField
                name={"nationalCode"}
                dir="ltr"
                placeholder={t("profile.accountInfo.nationalIdPlaceholder")}
                label={t("profile.accountInfo.nationalId")}
              />
            </div>
            <div className="col-span-full sm:col-span-6">
              <label
                htmlFor={"birthDay"}
                className="w-fit bold block mb-3 text-(--text-primary)"
              >
                {t("profile.accountInfo.birthDate")}
              </label>
              <BirthDateField name="birthDay" />

              <ErrorMessage
                name={"birthDay"}
                component="p"
                className="mt-1 px-3 text-(--error-text)"
              />
            </div>

            <div className="col-span-full sm:col-span-6">
              <h3 className="bold">{t("profile.accountInfo.gender")}</h3>

              <div className="flex items-center gap-6 px-2 mt-4">
                <label className="flex cursor-pointer items-center gap-2">
                  <Field
                    type="radio"
                    name="gender"
                    value="true"
                    className="peer sr-only"
                  />
                  <span className="size-5 rounded-full border-2 border-(--gray-400) peer-checked:border-(--main-blue) peer-checked:bg-(--main-blue) transition-all" />
                  <span className="text-lg">
                    {t("profile.accountInfo.male")}
                  </span>
                </label>

                <label className="flex cursor-pointer items-center gap-2">
                  <Field
                    type="radio"
                    name="gender"
                    value="false"
                    className="peer sr-only"
                  />
                  <span className="size-5 rounded-full border-2 border-(--gray-400) peer-checked:border-(--main-blue) peer-checked:bg-(--main-blue) transition-all" />
                  <span className="text-lg">
                    {t("profile.accountInfo.female")}
                  </span>
                </label>

                <span className="text-(--main-blue)">
                  {t("profile.accountInfo.select")}
                </span>
              </div>

              <ErrorMessage
                name={"gender"}
                component="p"
                className="mt-1 px-3 text-(--error-text)"
              />
            </div>

            <div className="col-span-full">
              <FormField
                name={"gmail"}
                dir="ltr"
                placeholder={t("auth:fields.emailPlaceholder")}
                label={t("auth:fields.email")}
              />
            </div>
            <div className="col-span-full">
              <FormField
                name={"homeAdderess"}
                placeholder={t("profile.accountInfo.addressPlaceholder")}
                label={t("profile.accountInfo.address")}
              />
            </div>
          </section>

          <SubmitBtn disabled={!dirty || isPending} />
        </Form>
      )}
    </Formik>
  );
};
export default AccountInfo;
