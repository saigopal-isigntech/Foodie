import type { Food } from "@/types/food";
export const foods: Food[] = [
  {
    id: "f1",
    restaurantId: "r1",
    restaurantName: "Spice Garden",
    name: "Chicken Biryani",
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d96c?auto=format&fit=crop&w=800&q=80",
    description:
      "Fragrant basmati rice cooked with tender chicken, aromatic spices and saffron.",
    price: 299,
    category: "Biryani",
    rating: 4.8,
    reviewCount: 1320,
    isVeg: false,
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "f2",
    restaurantId: "r1",
    restaurantName: "Spice Garden",
    name: "Paneer Biryani",
    image:
      "https://images.unsplash.com/photo-1633945274405-b6c8069047b0?auto=format&fit=crop&w=800&q=80",
    description:
      "Aromatic basmati rice layered with soft paneer and flavorful Indian spices.",
    price: 249,
    category: "Biryani",
    rating: 4.6,
    reviewCount: 860,
    isVeg: true,
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "f3",
    restaurantId: "r2",
    restaurantName: "The Burger House",
    name: "Classic Chicken Burger",
    image:
      "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=800&q=80",
    description:
      "Crispy chicken patty, fresh lettuce, tomato and signature sauce.",
    price: 229,
    category: "Burgers",
    rating: 4.7,
    reviewCount: 1120,
    isVeg: false,
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "f4",
    restaurantId: "r3",
    restaurantName: "Bella Italia",
    name: "Margherita Pizza",
    image:
      "https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=800&q=80",
    description:
      "Wood-fired pizza topped with tomato sauce, fresh mozzarella and basil.",
    price: 279,
    category: "Pizza",
    rating: 4.8,
    reviewCount: 940,
    isVeg: true,
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "f5",
    restaurantId: "r4",
    restaurantName: "Wok & Spice",
    name: "Schezwan Noodles",
    image:
      "https://images.unsplash.com/photo-1612929633738-8fe44f7ec841?auto=format&fit=crop&w=800&q=80",
    description:
      "Wok-tossed noodles with vegetables and spicy Schezwan sauce.",
    price: 199,
    category: "Chinese",
    rating: 4.5,
    reviewCount: 640,
    isVeg: true,
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "f6",
    restaurantId: "r5",
    restaurantName: "Green Bowl",
    name: "Avocado Buddha Bowl",
    image:
      "https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&w=800&q=80",
    description:
      "Fresh avocado, quinoa, greens, chickpeas and a light house dressing.",
    price: 269,
    category: "Healthy",
    rating: 4.7,
    reviewCount: 520,
    isVeg: true,
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "f7",
    restaurantId: "r6",
    restaurantName: "Dessert District",
    name: "Chocolate Brownie",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=800&q=80",
    description:
      "Rich, fudgy chocolate brownie served with a decadent chocolate drizzle.",
    price: 149,
    category: "Desserts",
    rating: 4.9,
    reviewCount: 740,
    isVeg: true,
    isAvailable: true,
    isPopular: true,
  },
  {
    id: "f8",
    restaurantId: "r3",
    restaurantName: "Bella Italia",
    name: "Creamy Alfredo Pasta",
    image:
      "https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80",
    description:
      "Creamy fettuccine pasta tossed in a rich parmesan Alfredo sauce.",
    price: 319,
    category: "Pasta",
    rating: 4.6,
    reviewCount: 580,
    isVeg: true,
    isAvailable: true,
    isPopular: true,
  },
];