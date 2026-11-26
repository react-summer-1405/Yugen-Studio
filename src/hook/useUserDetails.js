import { useQuery } from "@tanstack/react-query";
import { getUserDetails } from "../core/services/user/user.service";
import { useSelector } from "react-redux";

export const useUserDetails = () => {
  const isLoggedIn = useSelector((state) => !!state.auth.token);

  return useQuery({
    queryKey: ["user", "details"],
    queryFn: getUserDetails,
    select: (response) => response.data,
    enabled: isLoggedIn,
    staleTime: 1000 * 60 * 20,
    gcTime: 1000 * 60 * 25,
  });
};
