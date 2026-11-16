import { toast } from "@/components/ui/toast";
import { loginUser } from "@/core/services/auth/auth.service";
import { setToken, setUserId } from "@/core/store/slices/authSlice";
import { removeItemFromStorages } from "@/utils/removeItemFromStorages";
import { useMutation } from "@tanstack/react-query";
import { useDispatch } from "react-redux";
import { useNavigate } from "react-router-dom";

export const useLogin = ({ showToast = true } = {}) => {
  const dispatch = useDispatch();
  const navigateToPath = useNavigate();

  return useMutation({
    mutationFn: loginUser,
    onSuccess: (response, formData) => {
      const token = response?.data?.token;
      const userId = response?.data?.id;

      removeItemFromStorages("token");
      removeItemFromStorages("userId");

      const storage = formData.rememberMe ? localStorage : sessionStorage;
      storage.setItem("token", token);
      storage.setItem("userId", String(userId));

      dispatch(setToken(token));
      dispatch(setUserId(userId));

      // nextStep(); will add after knowing how the 2fa api check works
      navigateToPath("/");
      showToast && toast.success(response?.data?.message);
    },

    onError: (error) => {
      toast.error(
        error.response?.data?.message ?? "خطایی رخ داد، لطفا دوباره تلاش کنید",
      );
    },
  });
};
