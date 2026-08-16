import {
  getFoods as getFoodsApi,
  getFoodById as getFoodByIdApi,
  getFoodsByRestaurant as getFoodsByRestaurantApi,
} from "@/services/api/foodApi";

import type { Food } from "@/types/food";

export const getFoods = async (): Promise<Food[]> => {
  return getFoodsApi();
};

export const getFoodById = async (
  id: string,
): Promise<Food> => {
  return getFoodByIdApi(id);
};

export const getFoodsByRestaurant = async (
  restaurantId: string,
): Promise<Food[]> => {
  return getFoodsByRestaurantApi(restaurantId);
};
