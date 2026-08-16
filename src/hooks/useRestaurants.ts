import { useQuery } from "@tanstack/react-query";

import { getRestaurants } from "@/services/restaurantService";

export const useRestaurants = () => {
  return useQuery({
    queryKey: ["restaurants"],
    queryFn: getRestaurants,
    staleTime: 1000 * 60 * 5,
  });
};