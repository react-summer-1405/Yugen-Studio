import { useQuery } from "@tanstack/react-query";
import { getUserDetails } from "../core/services/user/user.service";

export const useUserDetails = () => {
  return useQuery({
    queryKey: ["user", "details"],
    queryFn: getUserDetails,
    select: (response) => response.data,
    staleTime: 1000 * 60 * 20,
    gcTime: 1000 * 60 * 25,
  });
};
