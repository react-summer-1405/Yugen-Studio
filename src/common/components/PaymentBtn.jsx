import { toast } from "@/components/ui/toast";
import { coursePaymentStepOne } from "@/core/services/payment/payment.service";
import { useMutation } from "@tanstack/react-query";
import { Wallet } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";
import { useTranslation } from "react-i18next";

const PaymentBtn = ({ id }) => {
  const { t } = useTranslation();

  const { mutate: paymentStepOne } = useMutation({
    mutationFn: coursePaymentStepOne,

    onSuccess: (response) => {
      if (response.data.success) {
        window.location.assign(response.data.link);
      }
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || t("payment.paymentStartError"),
        {
          icon: toastIcon(Wallet),
        },
      );
    },
  });

  return (
    <button
      onClick={() => paymentStepOne(id)}
      className={`px-4 py-1 border-2 border-(--page-bg) outline-3 outline-(--main-blue) rounded-full text-sm cursor-pointer text-(--white) whitespace-nowrap bg-(--main-blue) transition-all hover:bg-(--main-blue)/95 active:scale-[0.95]`}
    >
      {t("payment.pay")}
    </button>
  );
};
export default PaymentBtn;
