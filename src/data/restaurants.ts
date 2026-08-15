import type { Restaurant } from "@/types/restaurant";

export const restaurants: Restaurant[] = [
  {
    id: "1",
    name: "Spice Garden",
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4",
    cuisine: "Indian, North Indian",
    rating: 4.6,
    deliveryTime: "25-30 min",
    priceRange: "₹₹",
    location: "Banjara Hills",
    isOpen: true,
  },

  {
    id: "2",
    name: "Urban Tadka",
    image:
      "https://images.unsplash.com/photo-1552566626-52f8b828add9",
    cuisine: "Indian, Punjabi",
    rating: 4.4,
    deliveryTime: "30-35 min",
    priceRange: "₹₹",
    location: "Jubilee Hills",
    isOpen: true,
  },

  {
    id: "3",
    name: "The Food Factory",
    image:
      "https://images.unsplash.com/photo-1515003197210-e0cd71810b5f",
    cuisine: "Chinese, Asian",
    rating: 4.3,
    deliveryTime: "20-25 min",
    priceRange: "₹₹₹",
    location: "Madhapur",
    isOpen: true,
  },

  {
    id: "4",
    name: "Burger House",
    image:
      "https://images.unsplash.com/photo-1571091718767-18b5b1457add",
    cuisine: "Burgers, Fast Food",
    rating: 4.2,
    deliveryTime: "20-30 min",
    priceRange: "₹₹",
    location: "Hitech City",
    isOpen: false,
  },

  {
    id: "5",
    name: "Pizza Palace",
    image:
      "https://images.unsplash.com/photo-1579751626657-72bc17010498",
    cuisine: "Pizza, Italian",
    rating: 4.5,
    deliveryTime: "25-35 min",
    priceRange: "₹₹₹",
    location: "Kondapur",
    isOpen: true,
  },

  {
    id: "6",
    name: "Royal Biryani",
    image:
      "https://images.unsplash.com/photo-1563379091339-03246963d96c",
    cuisine: "Biryani, Indian",
    rating: 4.7,
    deliveryTime: "30-40 min",
    priceRange: "₹₹",
    location: "Mehdipatnam",
    isOpen: true,
  },
];