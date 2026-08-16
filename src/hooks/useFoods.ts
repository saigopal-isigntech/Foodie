import { useQuery } from "@tanstack/react-query";

import { getFoods } from "@/services/foodService";

export const useFoods = () => {
  return useQuery({
    queryKey: ["foods"],
    queryFn: getFoods,
    staleTime: 1000 * 60 * 5,
  });
};