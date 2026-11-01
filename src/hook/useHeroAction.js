import { useMutation, useQueryClient } from "@tanstack/react-query";
import { toast } from "@/components/ui/toast";

export const useHeroAction = (mutationFn, queryKey) => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn,
    onSuccess: (response) => {
      toast.success(response?.data?.message);
      console.log(queryKey);
      return queryClient.invalidateQueries({
        queryKey,
      });
    },
    onError: (error) => {
      toast.error(error?.response?.data?.message);
    },
  });
};
