import { useEffect } from "react";
import { toast } from "@/components/ui/toast";
import { Wifi, WifiOff } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";

export const useInternetConnection = () => {
  useEffect(() => {
    const toastId = "internet-connection";

    const handleOffline = () => {
      toast.error("اتصال اینترنت قطع شد", {
        id: toastId,
        icon: toastIcon(WifiOff),
        description: "لطفاً اتصال اینترنت خود را بررسی کنید.",
        duration: Infinity,
        dismissible: false,
      });
    };

    const handleOnline = () => {
      toast.success("اتصال اینترنت برقرار شد", {
        id: toastId,
        icon: toastIcon(Wifi),
        description: "اتصال شبکه دوباره در دسترس است.",
        duration: 3000,
        dismissible: true,
      });
    };

    if (!navigator.onLine) {
      handleOffline();
    }

    window.addEventListener("offline", handleOffline);
    window.addEventListener("online", handleOnline);

    return () => {
      window.removeEventListener("offline", handleOffline);
      window.removeEventListener("online", handleOnline);
      toast.dismiss(toastId);
    };
  }, []);
};
