import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";

export const useHeroAction = (mutationFn, queryKey, isReaction = false) => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn,
    onSuccess: (response) => {
      !isReaction && toast.success(response?.data?.message);
      console.log(response);

      return queryClient.invalidateQueries({
        queryKey,
      });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });
};
