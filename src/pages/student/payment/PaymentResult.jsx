import { toast } from "@/components/ui/toast";
import { coursePaymentStepTwo } from "@/core/services/payment/payment.service";
import { useFilterParams } from "@/hook/useFilterParams";
import { useMutation } from "@tanstack/react-query";
import { useEffect } from "react";
import { Link, useParams } from "react-router-dom";
import { CreditCard, Wallet } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";

const PaymentResult = () => {
  const { reserveId } = useParams();
  const { get } = useFilterParams();
  const authority = get("Authority");
  const status = get("Status");

  const { mutate: verifyPayment } = useMutation({
    mutationFn: coursePaymentStepTwo,

    onSuccess: (response) => {
      // console.log(response?.data);
      toast.success(response?.data?.message || "پرداخت موفق", {
        icon: toastIcon(CreditCard),
      });
    },

    onError: (error) => {
      toast.error(error?.response?.data?.message || "پرداخت نا موفق", {
        icon: toastIcon(Wallet),
      });
    },
  });

  useEffect(() => {
    if (!reserveId && !authority && status !== "OK") return;
    const paymentKey = `paymentVerify-${reserveId}${authority}`;

    if (sessionStorage.getItem(paymentKey)) return;
    else sessionStorage.setItem(paymentKey, "requested");

    verifyPayment({ reserveId, authority });
  }, [reserveId, authority, status, verifyPayment]);

  return (
    <section className="p-8">
      <h1 className="text-2xl bold">نتیجه پرداخت</h1>

      <article className="mt-14 mx-auto max-w-130 w-full rounded-2xl border border-(--student-border) shadow-sm p-7">
        <div className="text-center mt-5">
          <h2 className="text-xl bold">پرداخت با موفقیت انجام شد</h2>
          <p className="text-sm text-(--text-muted) mt-3">
            تراکنش شما تأیید شد و دوره به حساب کاربری‌تان اضافه شد.
          </p>
        </div>

        <div className="bg-(--service-bg) rounded-xl p-5 mt-8 text-sm">
          <div className="flex items-center justify-between">
            <span>وضعیت تراکنش</span>
            <span className="text-green-700 bg-green-100 rounded-full px-3 py-1 text-xs">
              تأیید شده
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-7">
          <Link
            to={"/student/my-courses"}
            className="px-4 py-3 text-center cursor-pointer bg-(--main-blue) rounded-xl text-white text-sm bold hover:opacity-90 transition-opacity"
          >
            مشاهده دوره‌های من
          </Link>

          <Link
            to={"/student/payments"}
            className="px-4 py-3 text-center border border-(--student-border) rounded-xl text-sm bold text-(--text-primary) hover:bg-(--service-bg) cursor-pointer transition-colors"
          >
            تاریخچه پرداخت‌ها
          </Link>
        </div>
      </article>
    </section>
  );
};

export default PaymentResult;
