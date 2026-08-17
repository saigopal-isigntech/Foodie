export interface FoodCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
  description: string;
}

export const categories: FoodCategory[] = [
  {
    id: "c1",
    name: "Pizza",
    icon: "🍕",
    color: "bg-red-50",
    description: "Cheesy & delicious",
  },
  {
    id: "c2",
    name: "Burgers",
    icon: "🍔",
    color: "bg-amber-50",
    description: "Juicy & filling",
  },
  {
    id: "c3",
    name: "Biryani",
    icon: "🍛",
    color: "bg-orange-50",
    description: "Rich & flavorful",
  },
  {
    id: "c4",
    name: "Chinese",
    icon: "🥡",
    color: "bg-yellow-50",
    description: "Hot & tasty",
  },
  {
    id: "c5",
    name: "Healthy",
    icon: "🥗",
    color: "bg-green-50",
    description: "Fresh & healthy",
  },
  {
    id: "c6",
    name: "Desserts",
    icon: "🍰",
    color: "bg-pink-50",
    description: "Sweet treats",
  },
  {
    id: "c7",
    name: "Coffee",
    icon: "☕",
    color: "bg-stone-100",
    description: "Freshly brewed",
  },
  {
    id: "c8",
    name: "Drinks",
    icon: "🥤",
    color: "bg-blue-50",
    description: "Cool & refreshing",
  },
];