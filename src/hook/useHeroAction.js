import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";
import { toastIcon } from "@/utils/toastIcon";

export const useHeroAction = (
  mutationFn,
  queryKey,
  isReaction = false,
  icon,
) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: (response) => {
      !isReaction &&
        toast.success(response?.data?.message, {
          icon: toastIcon(icon),
        });

      return queryClient.invalidateQueries({
        queryKey,
      });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message, {
        icon: toastIcon(icon),
      });
    },
  });
};
