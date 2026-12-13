import { useTranslation } from "react-i18next";
import { Form, Formik } from "formik";
import FormField from "../../../../../common/components/form-fields/FormField";
import SubmitBtn from "../../../components/SubmitBtn";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateUserLinks } from "../../../../../core/services/user/user.service";
import { toast } from "@/components/ui/toast";
import { useUserDetails } from "../../../../../hook/useUserDetails";
import { Link, Link2Off, UserX } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";

const getValidationSchema = (t) =>
  Yup.object({
    telegramLink: Yup.string()
      .url(t("profile.socialLinks.invalidLink"))
      .required(t("profile.socialLinks.telegramRequired"))
      .trim(),
    linkdinProfile: Yup.string()
      .url(t("profile.socialLinks.invalidLink"))
      .required(t("profile.socialLinks.linkedinRequired"))
      .trim(),
  });

const ProfileLinks = () => {
  const { t } = useTranslation("student");
  const { data } = useUserDetails();

  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: updateUserLinks,

    onSuccess: () => {
      toast.success(t("profile.socialLinks.success"), {
        icon: toastIcon(Link),
      });

      queryClient.invalidateQueries({
        queryKey: ["user", "details"],
      });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message || t("profile.socialLinks.saveError"),
        {
          icon: toastIcon(Link2Off),
        },
      );
    },
  });

  console.log(data);

  return (
    <Formik
      enableReinitialize
      initialValues={{
        telegramLink: data?.telegramLink ?? "",
        linkdinProfile: data?.linkdinProfile ?? "",
      }}
      validationSchema={getValidationSchema(t)}
      onSubmit={(value) => {
        if (!data?.birthDay) {
          toast.error(t("profile.socialLinks.completeAccount"), {
            icon: toastIcon(UserX),
          });
          return;
        }

        mutate({
          ...value,
          birthDay: data?.birthDay,
        });
      }}
    >
      <Form>
        <section className="w-full xl:w-[80%] 2xl:w-[60%] max-w-300 grid grid-cols-1 gap-4 sm:gap-7">
          <FormField
            name={"telegramLink"}
            dir="ltr"
            placeholder={t("profile.socialLinks.telegramPlaceholder")}
            label={t("profile.socialLinks.telegram")}
          />
          <FormField
            name={"linkdinProfile"}
            dir="ltr"
            placeholder={t("profile.socialLinks.linkedinPlaceholder")}
            label={t("profile.socialLinks.linkedin")}
          />
        </section>

        <SubmitBtn disabled={isPending} />
      </Form>
    </Formik>
  );
};
export default ProfileLinks;
