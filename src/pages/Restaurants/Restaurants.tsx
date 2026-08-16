import { useMemo, useState } from "react";

import RestaurantGrid from "@/components/restaurant/RestaurantGrid";
import { useRestaurants } from "@/hooks/useRestaurants";

const Restaurants = () => {
  const {
    data: restaurants = [],
    isLoading,
    isError,
    error,
  } = useRestaurants();

  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCuisine, setSelectedCuisine] =
    useState("All");
  const [sortBy, setSortBy] = useState("rating");

  const cuisines = useMemo(() => {
    const values = restaurants.flatMap((restaurant) =>
      restaurant.cuisine
        .split(",")
        .map((item) => item.trim()),
    );

    return ["All", ...Array.from(new Set(values))];
  }, [restaurants]);

  const filteredRestaurants = useMemo(() => {
    let result = [...restaurants];

    if (searchTerm.trim()) {
      const search = searchTerm.toLowerCase();

      result = result.filter((restaurant) =>
        [
          restaurant.name,
          restaurant.cuisine,
          restaurant.location,
        ].some((value) =>
          value.toLowerCase().includes(search),
        ),
      );
    }

    if (selectedCuisine !== "All") {
      result = result.filter((restaurant) =>
        restaurant.cuisine
          .toLowerCase()
          .includes(selectedCuisine.toLowerCase()),
      );
    }

    if (sortBy === "rating") {
      result.sort((a, b) => b.rating - a.rating);
    }

    if (sortBy === "delivery") {
      result.sort((a, b) =>
        a.deliveryTime.localeCompare(
          b.deliveryTime,
        ),
      );
    }

    return result;
  }, [
    restaurants,
    searchTerm,
    selectedCuisine,
    sortBy,
  ]);

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />

          <p className="mt-4 text-sm text-zinc-500">
            Loading restaurants...
          </p>
        </div>
      </div>
    );
  }

  if (isError) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center px-4">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-zinc-900">
            Unable to load restaurants
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            {error instanceof Error
              ? error.message
              : "Something went wrong."}
          </p>

          <p className="mt-4 text-xs text-zinc-400">
            Please try again in a moment.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <section className="border-b border-zinc-200 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-orange-500">
            Discover
          </p>

          <h1 className="mt-1 text-3xl font-black text-zinc-900 sm:text-4xl">
            Restaurants
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Find your favorite food and restaurants.
          </p>

          <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto_auto]">
            <input
              type="text"
              value={searchTerm}
              onChange={(event) =>
                setSearchTerm(event.target.value)
              }
              placeholder="Search restaurants..."
              className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />

            <select
              value={selectedCuisine}
              onChange={(event) =>
                setSelectedCuisine(event.target.value)
              }
              className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400"
            >
              {cuisines.map((cuisine) => (
                <option
                  key={cuisine}
                  value={cuisine}
                >
                  {cuisine}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value)
              }
              className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none focus:border-orange-400"
            >
              <option value="rating">
                Rating
              </option>

              <option value="delivery">
                Delivery Time
              </option>
            </select>
          </div>
        </div>
      </section>

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-zinc-900">
            {filteredRestaurants.length} Restaurants
          </h2>
        </div>

        {filteredRestaurants.length > 0 ? (
          <RestaurantGrid
            restaurants={filteredRestaurants}
          />
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-16 text-center">
            <h3 className="text-lg font-bold text-zinc-900">
              No restaurants found
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              Try changing your search or filters.
            </p>
          </div>
        )}
      </main>
    </div>
  );
};

export default Restaurants;