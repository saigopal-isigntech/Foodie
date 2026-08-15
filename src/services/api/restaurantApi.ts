import apiClient from "./client";

export interface ApiRestaurant {
  id: number;
  name: string;
  email: string;
}

export const getRestaurants =
  async (): Promise<ApiRestaurant[]> => {
    return apiClient<ApiRestaurant[]>(
      "/users",
    );
  };