import apiClient from "./client";
import type { Food } from "@/types/food";

export const getFoods = async (): Promise<Food[]> => {
  return apiClient<Food[]>("/foods");
};

export const getFoodById = async (
  id: string,
): Promise<Food> => {
  return apiClient<Food>(`/foods/${id}`);
};

export const getFoodsByRestaurant = async (
  restaurantId: string,
): Promise<Food[]> => {
  return apiClient<Food[]>(
    `/foods?restaurantId=${restaurantId}`,
  );
};