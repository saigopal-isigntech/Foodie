import { useQuery } from "@tanstack/react-query";

import { getRestaurantById } from "@/services/restaurantService";

export const useRestaurant = (
  restaurantId?: string,
) => {
  return useQuery({
    queryKey: ["restaurant", restaurantId],
    queryFn: () =>
      getRestaurantById(restaurantId as string),
    enabled: Boolean(restaurantId),
    staleTime: 1000 * 60 * 5,
  });
};