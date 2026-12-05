import { toast } from "@/components/ui/toast";
import { removeAccount } from "@/core/services/user/user.service";
import { updateAuthSession } from "@/utils/updateAuthSession";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useDispatch, useSelector } from "react-redux";
import { setToken } from "@/core/store/slices/authSlice";
import { UserMinus, UserX } from "lucide-react";
import { toastIcon } from "@/utils/toastIcon";

export const useRemoveAccount = () => {
  const dispatch = useDispatch();
  const queryClient = useQueryClient();
  const userId = useSelector((state) => state.auth.userId);

  return useMutation({
    mutationFn: removeAccount,
    onSuccess: async (response) => {
      const token = response.data.token;
      const rememberMe = !!localStorage.getItem("token");
      updateAuthSession(token, userId, rememberMe);
      dispatch(setToken(token));

      await queryClient.invalidateQueries({
        queryKey: ["user", "accounts"],
      });

      toast.success(response.data?.message ?? "حساب کاربری حذف شد", {
        icon: toastIcon(UserMinus),
      });
    },
    onError: (error) => {
      toast.error(error.response?.data?.message ?? error.message, {
        icon: toastIcon(UserX),
      });
    },
  });
};
