import { toast } from "@/components/ui/toast";
import { loginUser } from "@/core/services/auth/auth.service";
import { setToken, setUserId } from "@/core/store/slices/authSlice";
import { toastIcon } from "@/utils/toastIcon";
import { updateAuthSession } from "@/utils/updateAuthSession";
import { useMutation } from "@tanstack/react-query";
import { LogIn, ShieldAlert } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export const useLogin = ({ showToast = true } = {}) => {
  const { t } = useTranslation(["auth", "common"]);
  const dispatch = useDispatch();
  const navigateToPath = useNavigate();

  return useMutation({
    mutationFn: loginUser,
    onSuccess: (response, formData) => {
      const token = response?.data?.token;
      const userId = response?.data?.id;

      updateAuthSession(token, userId, formData.rememberMe);

      dispatch(setToken(token));
      dispatch(setUserId(userId));

      // nextStep(); will add after knowing how the 2fa api check works
      navigateToPath("/");
      showToast &&
        toast.success(response?.data?.message ?? t("login.success"), {
          icon: toastIcon(LogIn),
        });
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ?? t("common:errors.genericError"),
        {
          icon: toastIcon(ShieldAlert),
        },
      );
    },
  });
};
