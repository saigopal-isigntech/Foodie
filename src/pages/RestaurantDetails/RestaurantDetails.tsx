import {
  ArrowLeft,
  Clock,
  MapPin,
  Star,
  Truck,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";
import { useState } from "react";

import { restaurants } from "@/data/restaurants";
import { foods } from "@/data/foods";
import FoodCard from "@/components/food/FoodCard";

const RestaurantDetails = () => {
  const { restaurantId } = useParams();

  const [selectedCategory, setSelectedCategory] =
    useState("All");

  const restaurant = restaurants.find(
    (item) => item.id === restaurantId,
  );

  if (!restaurant) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center px-4">
        <div className="text-center">
          <div className="text-6xl">🍽️</div>

          <h1 className="mt-5 text-2xl font-bold text-zinc-900">
            Restaurant not found
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            The restaurant you are looking for does not
            exist.
          </p>

          <Link
            to="/restaurants"
            className="mt-6 inline-flex rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Back to restaurants
          </Link>
        </div>
      </div>
    );
  }

  const restaurantFoods = foods.filter(
    (food) => food.restaurantId === restaurant.id,
  );

  const categories = [
    "All",
    ...Array.from(
      new Set(restaurantFoods.map((food) => food.category)),
    ),
  ];

  const filteredFoods =
    selectedCategory === "All"
      ? restaurantFoods
      : restaurantFoods.filter(
          (food) => food.category === selectedCategory,
        );

  return (
    <div className="min-h-screen bg-zinc-50">
      {/* ================= BANNER ================= */}
      <section className="relative">
        <div className="h-[280px] w-full overflow-hidden sm:h-[350px]">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="h-full w-full object-cover"
          />

          <div className="absolute inset-0 bg-black/40" />
        </div>

        <div className="absolute left-0 right-0 top-6">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <Link
              to="/restaurants"
              className="inline-flex items-center gap-2 rounded-xl bg-white/90 px-4 py-2 text-sm font-semibold text-zinc-800 shadow transition hover:bg-white"
            >
              <ArrowLeft size={17} />
              Back
            </Link>
          </div>
        </div>

        {/* Restaurant info */}
        <div className="absolute bottom-0 left-0 right-0">
          <div className="mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
            <div className="flex flex-col gap-4 text-white">
              <div className="flex flex-wrap items-center gap-3">
                <span
                  className={`rounded-full px-3 py-1 text-xs font-bold ${
                    restaurant.isOpen
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                >
                  {restaurant.isOpen ? "Open now" : "Closed"}
                </span>

                <span className="rounded-full bg-white/20 px-3 py-1 text-xs font-semibold backdrop-blur">
                  {restaurant.priceRange}
                </span>
              </div>

              <h1 className="text-3xl font-black sm:text-4xl">
                {restaurant.name}
              </h1>

              <p className="text-sm text-white/90 sm:text-base">
                {restaurant.cuisine}
              </p>

              <div className="flex flex-wrap gap-5 text-sm">
                <div className="flex items-center gap-2">
                  <Star
                    size={17}
                    className="fill-yellow-400 text-yellow-400"
                  />
                  <span className="font-semibold">
                    {restaurant.rating}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <Clock size={17} />
                  <span>
                    {restaurant.deliveryTime}
                  </span>
                </div>

                <div className="flex items-center gap-2">
                  <MapPin size={17} />
                  <span>{restaurant.location}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= RESTAURANT INFO ================= */}
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto grid max-w-7xl gap-6 px-4 py-7 sm:grid-cols-3 sm:px-6 lg:px-8">
          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
              <Truck size={19} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-zinc-900">
                Fast delivery
              </h3>

              <p className="mt-1 text-xs text-zinc-500">
                Delivered in {restaurant.deliveryTime}
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
              <Star size={19} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-zinc-900">
                Highly rated
              </h3>

              <p className="mt-1 text-xs text-zinc-500">
                Rated {restaurant.rating} by customers
              </p>
            </div>
          </div>

          <div className="flex gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500">
              <MapPin size={19} />
            </div>

            <div>
              <h3 className="text-sm font-bold text-zinc-900">
                Location
              </h3>

              <p className="mt-1 text-xs text-zinc-500">
                {restaurant.location}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ================= MENU ================= */}
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div>
          <p className="text-sm font-semibold text-orange-500">
            Menu
          </p>

          <h2 className="mt-1 text-2xl font-black text-zinc-900 sm:text-3xl">
            What would you like to order?
          </h2>
        </div>

        {/* Categories */}
        <div className="mt-7 flex gap-2 overflow-x-auto pb-2">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              onClick={() =>
                setSelectedCategory(category)
              }
              className={`whitespace-nowrap rounded-full px-5 py-2.5 text-sm font-semibold transition ${
                selectedCategory === category
                  ? "bg-orange-500 text-white"
                  : "bg-white text-zinc-600 hover:bg-orange-50 hover:text-orange-500"
              }`}
            >
              {category}
            </button>
          ))}
        </div>

        {/* Food Grid */}
        {filteredFoods.length > 0 ? (
          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredFoods.map((food) => (
              <FoodCard
                key={food.id}
                food={food}
              />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white py-16 text-center">
            <div className="text-5xl">🍴</div>

            <h3 className="mt-4 font-bold text-zinc-900">
              No food items found
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              There are no items in this category.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default RestaurantDetails;