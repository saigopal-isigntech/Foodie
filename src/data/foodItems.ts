export interface FoodItem {
  id: number;
  restaurantId: number;
  name: string;
  description: string;
  price: number;
  category: string;
  rating: number;
  image: string;
  isVeg: boolean;
  popular?: boolean;
}

export const foodItems: FoodItem[] = [
  {
    id: 1,
    restaurantId: 1,
    name: "Chicken Biryani",
    description: "Fragrant basmati rice cooked with tender chicken and aromatic spices.",
    price: 249,
    category: "Biryani",
    rating: 4.9,
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d51a?auto=format&fit=crop&w=600&q=80",
    isVeg: false,
    popular: true,
  },
  {
    id: 2,
    restaurantId: 1,
    name: "Paneer Biryani",
    description: "Aromatic basmati rice with soft paneer and flavorful Indian spices.",
    price: 219,
    category: "Biryani",
    rating: 4.7,
    image:
      "https://images.unsplash.com/photo-1631515243349-e0cb75fb8d3a?auto=format&fit=crop&w=600&q=80",
    isVeg: true,
  },
  {
    id: 3,
    restaurantId: 1,
    name: "Butter Chicken",
    description: "Tender chicken cooked in a creamy tomato-based butter sauce.",
    price: 279,
    category: "Main Course",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?auto=format&fit=crop&w=600&q=80",
    isVeg: false,
    popular: true,
  },
  {
    id: 4,
    restaurantId: 1,
    name: "Paneer Tikka",
    description: "Grilled paneer cubes marinated with yogurt and Indian spices.",
    price: 199,
    category: "Starters",
    rating: 4.6,
    image:
      "https://images.unsplash.com/photo-1567188040759-fb8a883dc6d8?auto=format&fit=crop&w=600&q=80",
    isVeg: true,
  },
  {
    id: 5,
    restaurantId: 1,
    name: "Garlic Naan",
    description: "Soft Indian flatbread topped with garlic and fresh coriander.",
    price: 79,
    category: "Breads",
    rating: 4.5,
    image:
      "https://images.unsplash.com/photo-1601050690597-df0568f70950?auto=format&fit=crop&w=600&q=80",
    isVeg: true,
  },
  {
    id: 6,
    restaurantId: 1,
    name: "Gulab Jamun",
    description: "Soft milk-solid dumplings soaked in sweet sugar syrup.",
    price: 99,
    category: "Desserts",
    rating: 4.8,
    image:
      "https://images.unsplash.com/photo-1666190094760-4f3c3c6f8b13?auto=format&fit=crop&w=600&q=80",
    isVeg: true,
    popular: true,
  },
];