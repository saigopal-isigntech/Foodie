export interface FoodCategory {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const categories: FoodCategory[] = [
  {
    id: "c1",
    name: "Pizza",
    icon: "🍕",
    color: "bg-red-50",
  },
  {
    id: "c2",
    name: "Burgers",
    icon: "🍔",
    color: "bg-amber-50",
  },
  {
    id: "c3",
    name: "Biryani",
    icon: "🍛",
    color: "bg-orange-50",
  },
  {
    id: "c4",
    name: "Chinese",
    icon: "🍜",
    color: "bg-yellow-50",
  },
  {
    id: "c5",
    name: "Healthy",
    icon: "🥗",
    color: "bg-green-50",
  },
  {
    id: "c6",
    name: "Desserts",
    icon: "🍰",
    color: "bg-pink-50",
  },
  {
    id: "c7",
    name: "Coffee",
    icon: "☕",
    color: "bg-stone-100",
  },
  {
    id: "c8",
    name: "Drinks",
    icon: "🥤",
    color: "bg-blue-50",
  },
];