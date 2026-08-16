import {
  getRestaurants as getRestaurantsApi,
  getRestaurantById as getRestaurantByIdApi,
  type ApiRestaurant,
} from "@/services/api/restaurantApi";

import type { Restaurant } from "@/types/restaurant";

const convertRestaurant = (
  restaurant: ApiRestaurant,
): Restaurant => {
  return {
    id: String(restaurant.id),
    name: restaurant.name,
    image: restaurant.image,
    cuisine: restaurant.cuisine.join(", "),
    rating: restaurant.rating,
    reviewCount: 0,
    deliveryTime: restaurant.deliveryTime,
    priceRange:
      restaurant.priceForTwo <= 350
        ? "₹"
        : restaurant.priceForTwo <= 500
          ? "₹₹"
          : "₹₹₹",
    priceForTwo: restaurant.priceForTwo,
    location: restaurant.location,
    isOpen: restaurant.isOpen,
    description: restaurant.description,
    address: restaurant.address,
    phone: restaurant.phone,
  };
};

export const getRestaurants = async (): Promise<
  Restaurant[]
> => {
  const data = await getRestaurantsApi();

  return data.map(convertRestaurant);
};

export const getRestaurantById = async (
  id: string,
): Promise<Restaurant> => {
  const data = await getRestaurantByIdApi(id);

  return convertRestaurant(data);
};