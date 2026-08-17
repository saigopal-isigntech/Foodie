import { useEffect, useMemo, useState } from "react";
import { useSearchParams } from "react-router-dom";

import RestaurantGrid from "@/components/restaurant/RestaurantGrid";
import { useRestaurants } from "@/hooks/useRestaurants";

const Restaurants = () => {
  const {
    data: restaurants = [],
    isLoading,
    isError,
    error,
  } = useRestaurants();

  const [searchParams, setSearchParams] = useSearchParams();

  const categoryFromUrl =
    searchParams.get("category") || "";

  const searchFromUrl =
    searchParams.get("search") || "";

  const [searchTerm, setSearchTerm] =
    useState(searchFromUrl);

  const [selectedCuisine, setSelectedCuisine] =
    useState(
      categoryFromUrl || "All",
    );

  const [sortBy, setSortBy] =
    useState("rating");

  // =====================================================
  // SYNC SEARCH FROM URL
  // =====================================================

  useEffect(() => {
    setSearchTerm(searchFromUrl);
  }, [searchFromUrl]);

  // =====================================================
  // SYNC CATEGORY FROM URL
  // =====================================================

  useEffect(() => {
    if (categoryFromUrl) {
      setSelectedCuisine(categoryFromUrl);
    } else {
      setSelectedCuisine("All");
    }
  }, [categoryFromUrl]);

  // =====================================================
  // CUISINES
  // =====================================================

  const cuisines = useMemo(() => {
    const values = restaurants.flatMap(
      (restaurant) =>
        restaurant.cuisine
          .split(",")
          .map((item) => item.trim()),
    );

    return [
      "All",
      ...Array.from(new Set(values)),
    ];
  }, [restaurants]);

  // =====================================================
  // FILTER RESTAURANTS
  // =====================================================

  const filteredRestaurants = useMemo(() => {
    let result = [...restaurants];

    // ---------------------------------------------------
    // SEARCH FILTER
    // ---------------------------------------------------

    if (searchTerm.trim()) {
      const search =
        searchTerm.trim().toLowerCase();

      result = result.filter(
        (restaurant) =>
          [
            restaurant.name,
            restaurant.cuisine,
            restaurant.location,
          ].some((value) =>
            value
              .toLowerCase()
              .includes(search),
          ),
      );
    }

    // ---------------------------------------------------
    // CATEGORY / CUISINE FILTER
    // ---------------------------------------------------

    if (selectedCuisine !== "All") {
      const cuisine =
        selectedCuisine.toLowerCase();

      result = result.filter(
        (restaurant) =>
          restaurant.cuisine
            .toLowerCase()
            .includes(cuisine),
      );
    }

    // ---------------------------------------------------
    // SORT
    // ---------------------------------------------------

    if (sortBy === "rating") {
      result.sort(
        (a, b) => b.rating - a.rating,
      );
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

  // =====================================================
  // SEARCH CHANGE
  // =====================================================

  const handleSearchChange = (
    value: string,
  ) => {
    setSearchTerm(value);

    const params = new URLSearchParams(
      searchParams,
    );

    if (value.trim()) {
      params.set(
        "search",
        value.trim(),
      );
    } else {
      params.delete("search");
    }

    setSearchParams(params);
  };

  // =====================================================
  // CUISINE CHANGE
  // =====================================================

  const handleCuisineChange = (
    value: string,
  ) => {
    setSelectedCuisine(value);

    const params = new URLSearchParams(
      searchParams,
    );

    if (value === "All") {
      params.delete("category");
    } else {
      params.set("category", value);
    }

    setSearchParams(params);
  };

  // =====================================================
  // LOADING
  // =====================================================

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

  // =====================================================
  // ERROR
  // =====================================================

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

  // =====================================================
  // PAGE
  // =====================================================

  return (
    <div className="min-h-screen bg-zinc-50">

      {/* =================================================
          HEADER
      ================================================= */}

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

          {/* =================================================
              ACTIVE CATEGORY
          ================================================= */}

          {categoryFromUrl && (
            <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-sm font-semibold text-orange-600">
              <span>
                Category:
              </span>

              <span className="font-black">
                {categoryFromUrl}
              </span>

              <button
                type="button"
                onClick={() =>
                  handleCuisineChange("All")
                }
                className="ml-1 rounded-full px-1.5 text-orange-500 transition hover:bg-orange-100 hover:text-orange-700"
                aria-label="Clear category"
              >
                ×
              </button>
            </div>
          )}

          {/* =================================================
              FILTERS
          ================================================= */}

          <div className="mt-6 grid gap-4 md:grid-cols-[1fr_auto_auto]">

            {/* Search */}

            <input
              type="text"
              value={searchTerm}
              onChange={(event) =>
                handleSearchChange(
                  event.target.value,
                )
              }
              placeholder="Search restaurants..."
              className="w-full rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />

            {/* Cuisine */}

            <select
              value={selectedCuisine}
              onChange={(event) =>
                handleCuisineChange(
                  event.target.value,
                )
              }
              className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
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

            {/* Sort */}

            <select
              value={sortBy}
              onChange={(event) =>
                setSortBy(event.target.value)
              }
              className="rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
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

      {/* =================================================
          RESTAURANT RESULTS
      ================================================= */}

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-xl font-bold text-zinc-900">
              {filteredRestaurants.length}{" "}
              Restaurants
            </h2>

            {categoryFromUrl && (
              <p className="mt-1 text-sm text-zinc-500">
                Showing restaurants for{" "}
                <span className="font-semibold text-orange-500">
                  {categoryFromUrl}
                </span>
              </p>
            )}
          </div>
        </div>

        {filteredRestaurants.length > 0 ? (
          <RestaurantGrid
            restaurants={
              filteredRestaurants
            }
          />
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-16 text-center">

            <h3 className="text-lg font-bold text-zinc-900">
              No restaurants found
            </h3>

            <p className="mt-2 text-sm text-zinc-500">
              Try changing your search or
              category.
            </p>

            {categoryFromUrl && (
              <button
                type="button"
                onClick={() =>
                  handleCuisineChange("All")
                }
                className="mt-5 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                View all restaurants
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
};

export default Restaurants;