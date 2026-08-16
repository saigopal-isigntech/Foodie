import apiClient from "./client";

export interface ApiRestaurant {
  id: number;
  name: string;
  image: string;
  cuisine: string[];
  rating: number;
  deliveryTime: string;
  priceForTwo: number;
  location: string;
  isOpen: boolean;
  description: string;
  address: string;
  phone: string;
}

export const getRestaurants = async (): Promise<
  ApiRestaurant[]
> => {
  return apiClient<ApiRestaurant[]>("/restaurants");
};

export const getRestaurantById = async (
  id: string,
): Promise<ApiRestaurant> => {
  return apiClient<ApiRestaurant>(
    `/restaurants/${id}`,
  );
};