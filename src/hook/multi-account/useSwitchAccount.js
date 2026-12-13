import { toast } from "@/components/ui/toast";
import { activeAccount } from "@/core/services/user/user.service";
import { updateAuthSession } from "@/utils/updateAuthSession";
import { useMutation } from "@tanstack/react-query";
import { RefreshCw } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";
import { useTranslation } from "react-i18next";
import Cookies from "js-cookie";

export const useSwitchAccount = () => {
  const { t } = useTranslation("student");
  return useMutation({
    mutationFn: activeAccount,
    onSuccess: (response, accountId) => {
      const token = response.data?.token;
      const rememberMe = Cookies.get("rememberMe") === "true";
      updateAuthSession(token, accountId, rememberMe);
      window.location.replace("/student/dashboard");
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || t("accounts.switchError"), {
        icon: toastIcon(RefreshCw),
      });
    },
  });
};
