import { toast } from "@/components/ui/toast";
import { addAccount } from "@/core/services/user/user.service";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { updateAuthSession } from "@/utils/updateAuthSession";
import { useSelector, useDispatch } from "react-redux";
import { setToken } from "@/core/store/slices/authSlice";
import { UserPlus, UserX } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";
import { useTranslation } from "react-i18next";
import Cookies from "js-cookie";

export const useAddAccount = () => {
  const { t } = useTranslation("student");
  const userId = useSelector((state) => state.auth.userId);
  const dispatch = useDispatch();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (values) => {
      const response = await addAccount(values);
      if (response?.data?.success === false) {
        throw new Error(response?.data?.message);
      }
      return response;
    },
    onSuccess: async (response) => {
      const token = response?.data?.token;
      const rememberMe = Cookies.get("rememberMe") === "true";
      updateAuthSession(token, userId, rememberMe);
      dispatch(setToken(token));

      await queryClient.invalidateQueries({
        queryKey: ["user", "accounts"],
      });

      toast.success(response?.data?.message || t("accounts.added"), {
        icon: toastIcon(UserPlus),
      });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message || t("accounts.addError"), {
        icon: toastIcon(UserX),
      });
    },
  });
};
