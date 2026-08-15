
import {
  ChevronDown,
  Filter,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { useMemo, useState } from "react";

import { restaurants } from "@/data/restaurants";

type SortOption =
  | "default"
  | "rating-high"
  | "rating-low"
  | "price-low"
  | "price-high";

const Restaurants = () => {
  const [search, setSearch] = useState("");
  const [cuisine, setCuisine] = useState("All");
  const [rating, setRating] = useState("All");
  const [priceRange, setPriceRange] = useState("All");
  const [availability, setAvailability] =
    useState("All");
  const [sortBy, setSortBy] =
    useState<SortOption>("default");

  const [showFilters, setShowFilters] =
    useState(false);

  /*
   * Create unique cuisine list
   */
  const cuisines = useMemo(() => {
    const values = restaurants.map(
      (restaurant) => restaurant.cuisine,
    );

    return ["All", ...new Set(values)];
  }, []);

  /*
   * Filtering + Sorting
   */
  const filteredRestaurants = useMemo(() => {
    const searchValue = search
      .trim()
      .toLowerCase();

    let result = restaurants.filter(
      (restaurant) => {
        const matchesSearch =
          restaurant.name
            .toLowerCase()
            .includes(searchValue) ||
          restaurant.cuisine
            .toLowerCase()
            .includes(searchValue);

        const matchesCuisine =
          cuisine === "All" ||
          restaurant.cuisine === cuisine;

        const matchesRating =
          rating === "All" ||
          restaurant.rating >= Number(rating);

        const matchesAvailability =
          availability === "All" ||
          (availability === "Open"
            ? restaurant.isOpen
            : !restaurant.isOpen);

        const matchesPrice =
          priceRange === "All" ||
          (priceRange === "Low"
            ? restaurant.priceRange === "₹"
            : priceRange === "Medium"
              ? restaurant.priceRange === "₹₹"
              : restaurant.priceRange === "₹₹₹");

        return (
          matchesSearch &&
          matchesCuisine &&
          matchesRating &&
          matchesAvailability &&
          matchesPrice
        );
      },
    );

    /*
     * Sorting
     */
    if (sortBy === "rating-high") {
      result = [...result].sort(
        (a, b) => b.rating - a.rating,
      );
    }

    if (sortBy === "rating-low") {
      result = [...result].sort(
        (a, b) => a.rating - b.rating,
      );
    }

    if (sortBy === "price-low") {
      result = [...result].sort(
        (a, b) =>
          a.priceRange.length -
          b.priceRange.length,
      );
    }

    if (sortBy === "price-high") {
      result = [...result].sort(
        (a, b) =>
          b.priceRange.length -
          a.priceRange.length,
      );
    }

    return result;
  }, [
    search,
    cuisine,
    rating,
    priceRange,
    availability,
    sortBy,
  ]);

  /*
   * Reset filters
   */
  const resetFilters = () => {
    setSearch("");
    setCuisine("All");
    setRating("All");
    setPriceRange("All");
    setAvailability("All");
    setSortBy("default");
  };

  const hasActiveFilters =
    search !== "" ||
    cuisine !== "All" ||
    rating !== "All" ||
    priceRange !== "All" ||
    availability !== "All";

  return (
    <div className="min-h-screen bg-zinc-50">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Header */}
        <div>
          <p className="text-sm font-semibold text-orange-500">
            Discover great food
          </p>

          <h1 className="mt-1 text-3xl font-black text-zinc-900 sm:text-4xl">
            Restaurants
          </h1>

          <p className="mt-2 max-w-2xl text-sm leading-6 text-zinc-500">
            Find the perfect restaurant and explore
            delicious food near you.
          </p>
        </div>

        {/* Search */}
        <div className="mt-7 flex flex-col gap-3 lg:flex-row">

          <div className="relative flex-1">
            <Search
              size={20}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
            />

            <input
              type="search"
              value={search}
              onChange={(event) =>
                setSearch(event.target.value)
              }
              placeholder="Search restaurants or cuisines..."
              className="h-12 w-full rounded-xl border border-zinc-200 bg-white pl-11 pr-11 text-sm text-zinc-800 outline-none transition placeholder:text-zinc-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
            />

            {search && (
              <button
                type="button"
                onClick={() => setSearch("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400 hover:text-zinc-700"
                aria-label="Clear search"
              >
                <X size={18} />
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() =>
              setShowFilters((current) => !current)
            }
            className="inline-flex h-12 items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-5 text-sm font-bold text-zinc-700 transition hover:border-orange-300 hover:text-orange-500 lg:hidden"
          >
            <SlidersHorizontal size={18} />
            Filters
          </button>

          {/* Sort */}
          <div className="relative">
            <select
              value={sortBy}
              onChange={(event) =>
                setSortBy(
                  event.target.value as SortOption,
                )
              }
              className="h-12 w-full appearance-none rounded-xl border border-zinc-200 bg-white px-4 pr-10 text-sm font-semibold text-zinc-700 outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100 lg:w-56"
            >
              <option value="default">
                Sort: Recommended
              </option>

              <option value="rating-high">
                Rating: High to Low
              </option>

              <option value="rating-low">
                Rating: Low to High
              </option>

              <option value="price-low">
                Price: Low to High
              </option>

              <option value="price-high">
                Price: High to Low
              </option>
            </select>

            <ChevronDown
              size={17}
              className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-zinc-400"
            />
          </div>
        </div>

        {/* Filters */}
        <section
          className={`mt-5 rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm ${
            showFilters
              ? "block"
              : "hidden lg:block"
          }`}
        >
          <div className="flex flex-col gap-5">

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Filter
                  size={18}
                  className="text-orange-500"
                />

                <h2 className="text-sm font-black text-zinc-900">
                  Filters
                </h2>
              </div>

              {hasActiveFilters && (
                <button
                  type="button"
                  onClick={resetFilters}
                  className="text-xs font-bold text-orange-500 hover:text-orange-600"
                >
                  Clear All
                </button>
              )}
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">

              {/* Cuisine */}
              <div>
                <label
                  htmlFor="cuisine"
                  className="mb-2 block text-xs font-bold uppercase tracking-wide text-zinc-500"
                >
                  Cuisine
                </label>

                <select
                  id="cuisine"
                  value={cuisine}
                  onChange={(event) =>
                    setCuisine(event.target.value)
                  }
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                >
                  {cuisines.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>
              </div>

              {/* Rating */}
              <div>
                <label
                  htmlFor="rating"
                  className="mb-2 block text-xs font-bold uppercase tracking-wide text-zinc-500"
                >
                  Rating
                </label>

                <select
                  id="rating"
                  value={rating}
                  onChange={(event) =>
                    setRating(event.target.value)
                  }
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                >
                  <option value="All">
                    All Ratings
                  </option>

                  <option value="4.5">
                    4.5+ ⭐
                  </option>

                  <option value="4">
                    4.0+ ⭐
                  </option>

                  <option value="3">
                    3.0+ ⭐
                  </option>
                </select>
              </div>

              {/* Price */}
              <div>
                <label
                  htmlFor="price"
                  className="mb-2 block text-xs font-bold uppercase tracking-wide text-zinc-500"
                >
                  Price Range
                </label>

                <select
                  id="price"
                  value={priceRange}
                  onChange={(event) =>
                    setPriceRange(event.target.value)
                  }
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                >
                  <option value="All">
                    All Prices
                  </option>

                  <option value="Low">
                    ₹ Budget
                  </option>

                  <option value="Medium">
                    ₹₹ Moderate
                  </option>

                  <option value="High">
                    ₹₹₹ Premium
                  </option>
                </select>
              </div>

              {/* Availability */}
              <div>
                <label
                  htmlFor="availability"
                  className="mb-2 block text-xs font-bold uppercase tracking-wide text-zinc-500"
                >
                  Availability
                </label>

                <select
                  id="availability"
                  value={availability}
                  onChange={(event) =>
                    setAvailability(
                      event.target.value,
                    )
                  }
                  className="h-11 w-full rounded-xl border border-zinc-200 bg-white px-3 text-sm font-semibold text-zinc-700 outline-none focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                >
                  <option value="All">
                    All Restaurants
                  </option>

                  <option value="Open">
                    Open Now
                  </option>

                  <option value="Closed">
                    Closed
                  </option>
                </select>
              </div>
            </div>
          </div>
        </section>

        {/* Result Count */}
        <div className="mt-8 flex items-center justify-between">
          <p className="text-sm text-zinc-500">
            Showing{" "}
            <span className="font-bold text-zinc-900">
              {filteredRestaurants.length}
            </span>{" "}
            restaurants
          </p>
        </div>

        {/* Restaurant Grid */}
        {filteredRestaurants.length > 0 ? (
          <div className="mt-5 grid gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredRestaurants.map((restaurant) => (
              <div
                key={restaurant.id}
                className="rounded-2xl border border-zinc-200 bg-white p-4"
              >
                <h3 className="text-lg font-bold text-zinc-900">
                  {restaurant.name}
                </h3>
                <p className="mt-1 text-sm text-zinc-500">
                  {restaurant.cuisine} • {restaurant.priceRange}
                </p>
                <p className="mt-2 text-sm font-semibold text-zinc-700">
                  {restaurant.rating} ⭐ {restaurant.isOpen ? "Open" : "Closed"}
                </p>
              </div>
            ))}
          </div>
        ) : (
          /* Empty State */
          <div className="mt-8 rounded-2xl border border-zinc-200 bg-white px-6 py-16 text-center">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50">
              <Search
                size={28}
                className="text-orange-500"
              />
            </div>

            <h2 className="mt-5 text-xl font-black text-zinc-900">
              No restaurants found
            </h2>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
              We couldn't find restaurants matching
              your search or selected filters. Try
              changing your filters.
            </p>

            <button
              type="button"
              onClick={resetFilters}
              className="mt-6 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              Clear Filters
            </button>
          </div>
        )}

      </main>
    </div>
  );
};

export default Restaurants;