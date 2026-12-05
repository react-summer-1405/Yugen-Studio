import { toast } from "@/components/ui/toast";
import { activeAccount } from "@/core/services/user/user.service";
import { updateAuthSession } from "@/utils/updateAuthSession";
import { useMutation } from "@tanstack/react-query";
import { RefreshCw } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";

export const useSwitchAccount = () => {
  return useMutation({
    mutationFn: activeAccount,
    onSuccess: (response, accountId) => {
      const token = response.data?.token;
      const rememberMe = !!localStorage.getItem("token");
      updateAuthSession(token, accountId, rememberMe);
      window.location.replace("/student/dashboard");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message ?? "خطا در تغییر حساب کاربری", {
        icon: toastIcon(RefreshCw),
      });
    },
  });
};
