import { Form, Formik } from "formik";
import * as Yup from "yup";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";
import { useUserDetails } from "../../../hook/useUserDetails";
import { Switch } from "radix-ui";
import RefetchButton from "@/common/components/RefetchButton";
import SecurityIcon from "@/layout/student/svg/security-settings.svg?react";
import SecurityField from "./components/SecurityField";
import TelegramIcon from "../svg/telegram.svg?react";
import EmailIcon from "../svg/email.svg?react";
import { updateSecuritySettings } from "@/core/services/security/security.service";
import SecuritySettingsSkeleton from "./components/SecuritySettingsSkeleton";
import { ShieldCheck, ShieldAlert } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";

const validationSchema = Yup.object({
  recoveryEmail: Yup.string()
    .trim()
    .email("ایمیل وارد شده معتبر نیست")
    .max(254, "ایمیل وارد شده بیش از حد طولانی است"),

  twoStepAuth: Yup.boolean().required(),

  telegramUsername: Yup.string()
    .trim()
    .max(150, "آیدی تلگرام بیش از حد طولانی است"),
});

const SecuritySettings = () => {
  const { data, isLoading, isError } = useUserDetails();
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: updateSecuritySettings,
    onSuccess: () => {
      toast.success("تنظیمات امنیتی با موفقیت ذخیره شد", {
        icon: toastIcon(ShieldCheck),
      });

      queryClient.invalidateQueries({
        queryKey: ["user", "details"],
      });
    },
    onError: (error) => {
      toast.error(
        error?.response?.data?.message || "ذخیره تنظیمات ناموفق بود",
        {
          icon: toastIcon(ShieldAlert),
        },
      );
    },
  });

  return isLoading ? (
    <SecuritySettingsSkeleton />
  ) : isError ? (
    <RefetchButton />
  ) : (
    <section dir="rtl" className="w-full p-1 sm:p-5">
      <div className="mb-8 flex items-center gap-4">
        <div className="rounded-3xl flex justify-center items-center size-17 shrink-0 bg-(--main-blue)/10 text-(--main-blue)">
          <SecurityIcon className="size-6" />
        </div>
        <div>
          <h1 className="bold text-xl sm:text-2xl text-(--text-primary)">
            تنظیمات امنیتی
          </h1>
          <p className="mt-1 text-sm sm:text-base text-(--text-secondary)">
            اطلاعات بازیابی و تنظیمات امنیت حساب کاربری خود را مدیریت کنید.
          </p>
        </div>
      </div>
      <Formik
        enableReinitialize
        initialValues={{
          recoveryEmail: data?.recoveryEmail ?? "",
          twoStepAuth: data?.twoStepAuth ?? false,
          telegramUsername: data?.telegramUsername ?? "",
        }}
        validationSchema={validationSchema}
        onSubmit={(values) => {
          mutate(values);
        }}
      >
        {({ dirty, values, setFieldValue }) => (
          <Form className="flex flex-col gap-4">
            <fieldset
              disabled={isPending}
              className="flex flex-col gap-3 sm:gap-5"
            >
              <SecurityField
                label="ایمیل بازیابی"
                desc="ایمیلی که در صورت نیاز برای بازیابی حساب کاربری استفاده می‌شود."
                fieldName="recoveryEmail"
                placeholder="example@gmail.com"
                Icon={EmailIcon}
              />
              <SecurityField
                label="حساب تلگرام"
                desc="اطلاعات تلگرام متصل به حساب کاربری خود را وارد کنید."
                fieldName="telegramUsername"
                placeholder="@username"
                Icon={TelegramIcon}
              />
              <div className="flex items-center justify-between gap-5 rounded-2xl border border-(--student-border) p-6">
                <div>
                  <h2 className="bold text-(--text-primary)">
                    احراز هویت دو مرحله‌ای
                  </h2>
                  <p className="mt-2 text-sm  text-(--text-secondary)">
                    با فعال‌سازی این گزینه، امنیت ورود به حساب کاربری افزایش
                    پیدا می‌کند.
                  </p>
                </div>
                <Switch.Root
                  id="twoStepAuth"
                  checked={values.twoStepAuth}
                  onCheckedChange={(checked) =>
                    setFieldValue("twoStepAuth", checked)
                  }
                  className="relative h-8 w-14 shrink-0 cursor-pointer rounded-full bg-(--gray-400) transition-colors data-[state=checked]:bg-(--main-blue) "
                >
                  <Switch.Thumb className="absolute right-1 top-1 size-6 rounded-full bg-white shadow-md transition-transform data-[state=checked]:-translate-x-6" />
                </Switch.Root>
              </div>
            </fieldset>
            <div className="flex justify-end">
              <button
                type={dirty ? "submit" : "button"}
                disabled={!dirty || isPending}
                className="w-full sm:w-40 cursor-pointer rounded-full bg-(--main-blue) px-6 py-4 sm:py-3 text-sm bold text-(--white) transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isPending ? "در حال ذخیره..." : "اعمال تغییرات"}
              </button>
            </div>
          </Form>
        )}
      </Formik>
    </section>
  );
};

export default SecuritySettings;
