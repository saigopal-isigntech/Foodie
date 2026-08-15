export interface Food {
  id: string;
  restaurantId: string;
  restaurantName: string;
  name: string;
  image: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  reviewCount: number;
  isVeg: boolean;
  isAvailable: boolean;
  isPopular: boolean;
}