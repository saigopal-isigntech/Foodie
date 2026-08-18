import { useQuery } from "@tanstack/react-query";

import { getOrderById } from "@/services/orderService";

export const useOrder = (orderId?: string) => {
  return useQuery({
    queryKey: ["order", orderId],
    queryFn: () => getOrderById(orderId as string),
    enabled: Boolean(orderId),
    staleTime: 1000 * 60 * 5,
  });
};