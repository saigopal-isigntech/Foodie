import { useQuery } from "@tanstack/react-query";

import { getFoodsByRestaurant } from "@/services/foodService";

export const useRestaurantFoods = (
  restaurantId?: string,
) => {
  return useQuery({
    queryKey: [
      "foods",
      "restaurant",
      restaurantId,
    ],

    queryFn: () =>
      getFoodsByRestaurant(
        restaurantId as string,
      ),

    enabled: Boolean(restaurantId),

    staleTime: 1000 * 60 * 5,
  });
};