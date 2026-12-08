import { toast } from "@/components/ui/toast";
import { coursePaymentStepTwo } from "@/core/services/payment/payment.service";
import { useFilterParams } from "@/hook/useFilterParams";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { toastIcon } from "@/utils/toastIcon";
import { useTranslation } from "react-i18next";
import {
  CreditCard,
  Wallet,
  LoaderCircle,
  CircleCheck,
  CircleX,
  CircleAlert,
} from "lucide-react";

const PaymentResult = () => {
  const { t } = useTranslation("student");
  const { reserveId } = useParams();
  const { get } = useFilterParams();
  const authority = get("Authority");
  const status = get("Status");

  const queryClient = useQueryClient();

  const {
    mutate: verifyPayment,
    data,
    isPending,
    isSuccess,
    isIdle,
  } = useMutation({
    mutationFn: coursePaymentStepTwo,
    retry: false,

    onSuccess: (response) => {
      if (response.data?.success !== true) {
        toast.error(t("paymentResult.unconfirmedTitle"), {
          icon: toastIcon(CircleAlert),
        });
        return;
      }

      toast.success(t("paymentResult.success"), {
        icon: toastIcon(CreditCard),
      });

      queryClient.invalidateQueries({
        queryKey: ["myCourses"],
      });

      queryClient.invalidateQueries({
        queryKey: ["student", "payments"],
      });
    },

    onError: (error) => {
      toast.error(
        error?.response?.data?.message || t("paymentResult.failure"),
        {
          icon: toastIcon(Wallet),
        },
      );
    },
  });

  const isPaymentValid = !!reserveId && !!authority && status === "OK";

  const paymentKey = `paymentVerify-${reserveId}-${authority}`;

  const [alreadyRequested] = useState(
    () => !!sessionStorage.getItem(paymentKey),
  );

  useEffect(() => {
    if (!isPaymentValid) return;

    if (sessionStorage.getItem(paymentKey)) return;

    sessionStorage.setItem(paymentKey, "requested");

    verifyPayment({ reserveId, authority });
  }, [isPaymentValid, paymentKey, reserveId, authority, verifyPayment]);

  const isConfirmed =
    isPaymentValid && isSuccess && data?.data?.success === true;

  const isChecking =
    isPaymentValid && (isPending || (isIdle && !alreadyRequested));

  const paymentState = !isPaymentValid
    ? "invalid"
    : isChecking
      ? "checking"
      : isConfirmed
        ? "success"
        : "unconfirmed";

  const paymentStates = {
    checking: {
      title: t("paymentResult.checkingTitle"),
      description: t("paymentResult.checkingDescription"),
      status: t("paymentResult.checkingStatus"),
      color: "text-blue-500 bg-blue-500/10",
      Icon: LoaderCircle,
    },
    success: {
      title: t("paymentResult.successTitle"),
      description: t("paymentResult.successDescription"),
      status: t("paymentResult.approved"),
      color: "text-green-500 bg-green-500/10",
      Icon: CircleCheck,
    },
    invalid: {
      title: t("paymentResult.invalidTitle"),
      description: t("paymentResult.invalidDescription"),
      status: t("paymentResult.invalidStatus"),
      color: "text-red-500 bg-red-500/10",
      Icon: CircleX,
    },
    unconfirmed: {
      title: t("paymentResult.unconfirmedTitle"),
      description: t("paymentResult.unconfirmedDescription"),
      status: t("paymentResult.unconfirmedStatus"),
      color: "text-amber-500 bg-amber-500/10",
      Icon: CircleAlert,
    },
  };

  const {
    title,
    description,
    color,
    Icon,
    status: paymentStatus,
  } = paymentStates[paymentState];

  return (
    <section className="p-8">
      <h1 className="text-2xl bold">{t("paymentResult.title")}</h1>

      <article className="mt-14 mx-auto max-w-130 w-full rounded-2xl border border-(--student-border) shadow-sm p-7">
        <div className="text-center mt-5 flex flex-col items-center">
          <div
            className={`size-18 flex items-center justify-center rounded-full mb-5 ${color}`}
          >
            <Icon className={`size-9 ${isChecking ? "animate-spin" : ""}`} />
          </div>

          <h2 className="text-xl bold">{title}</h2>

          <p className="text-sm text-(--text-muted) mt-3">{description}</p>
        </div>

        <div className="bg-(--service-bg) rounded-xl p-5 mt-8 text-sm">
          <div className="flex items-center justify-between">
            <span>{t("paymentResult.transactionStatus")}</span>

            <span className={`rounded-full px-3 py-1 text-xs ${color}`}>
              {paymentStatus}
            </span>
          </div>
        </div>

        {!isChecking && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7">
            <Link
              to="/student/my-courses"
              className="px-4 py-3 text-center cursor-pointer bg-(--main-blue) rounded-xl text-white text-sm bold hover:opacity-90 transition-opacity"
            >
              {t("paymentResult.viewCourses")}
            </Link>

            <Link
              to="/student/payments"
              className="px-4 py-3 text-center border border-(--student-border) rounded-xl text-sm bold text-(--text-primary) hover:bg-(--service-bg) cursor-pointer transition-colors"
            >
              {t("paymentResult.history")}
            </Link>
          </div>
        )}
      </article>
    </section>
  );
};

export default PaymentResult;