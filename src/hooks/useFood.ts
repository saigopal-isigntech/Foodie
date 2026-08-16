import { useQuery } from "@tanstack/react-query";

import { getFoodById } from "@/services/foodService";

export const useFood = (id?: string) => {
  return useQuery({
    queryKey: ["food", id],
    queryFn: () => getFoodById(id as string),
    enabled: Boolean(id),
    staleTime: 1000 * 60 * 5,
  });
};