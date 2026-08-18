import {
  Check,
  ChevronDown,
  Clock3,
  Search,
  SlidersHorizontal,
  Star,
  X,
} from "lucide-react";
import { useEffect, useMemo, useRef, useState } from "react";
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

  const [searchParams, setSearchParams] =
    useSearchParams();

  const categoryFromUrl =
    searchParams.get("category") || "";

  const searchFromUrl =
    searchParams.get("search") || "";

  const [searchTerm, setSearchTerm] =
    useState(searchFromUrl);

  const [selectedCuisine, setSelectedCuisine] =
    useState(categoryFromUrl || "All");

  const [sortBy, setSortBy] =
    useState("rating");

  const [sortOpen, setSortOpen] =
    useState(false);

  const [mobileFiltersOpen, setMobileFiltersOpen] =
    useState(false);

  const sortRef =
    useRef<HTMLDivElement>(null);

  // =====================================================
  // SYNC URL SEARCH
  // =====================================================

  useEffect(() => {
    setSearchTerm(searchFromUrl);
  }, [searchFromUrl]);

  // =====================================================
  // SYNC URL CATEGORY
  // =====================================================

  useEffect(() => {
    setSelectedCuisine(
      categoryFromUrl || "All",
    );
  }, [categoryFromUrl]);

  // =====================================================
  // CLOSE SORT DROPDOWN
  // =====================================================

  useEffect(() => {
    const handleOutsideClick = (
      event: MouseEvent,
    ) => {
      if (
        sortRef.current &&
        !sortRef.current.contains(
          event.target as Node,
        )
      ) {
        setSortOpen(false);
      }
    };

    document.addEventListener(
      "mousedown",
      handleOutsideClick,
    );

    return () => {
      document.removeEventListener(
        "mousedown",
        handleOutsideClick,
      );
    };
  }, []);

  // =====================================================
  // CUISINES
  // =====================================================

  const cuisines = useMemo(() => {
    const values = restaurants.flatMap(
      (restaurant) =>
        restaurant.cuisine
          .split(",")
          .map((item) => item.trim())
          .filter(Boolean),
    );

    return [
      "All",
      ...Array.from(new Set(values)),
    ];
  }, [restaurants]);

  // =====================================================
  // FILTER + SORT
  // =====================================================

  const filteredRestaurants = useMemo(() => {
    let result = [...restaurants];

    // SEARCH
    if (searchTerm.trim()) {
      const search =
        searchTerm.trim().toLowerCase();

      result = result.filter((restaurant) =>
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

    // CUISINE
    if (selectedCuisine !== "All") {
      const cuisine =
        selectedCuisine.toLowerCase();

      result = result.filter((restaurant) =>
        restaurant.cuisine
          .toLowerCase()
          .includes(cuisine),
      );
    }

    // SORT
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
  // SEARCH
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
  // CUISINE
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
  // CLEAR ALL
  // =====================================================

  const clearFilters = () => {
    setSearchTerm("");
    setSelectedCuisine("All");
    setSortBy("rating");
    setSortOpen(false);

    setSearchParams({});
  };

  // =====================================================
  // ACTIVE FILTER STATE
  // =====================================================

  const hasFilters =
    searchTerm.trim() !== "" ||
    selectedCuisine !== "All" ||
    sortBy !== "rating";

  const sortLabel =
    sortBy === "rating"
      ? "Top Rated"
      : "Fastest Delivery";

  // =====================================================
  // LOADING
  // =====================================================

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center bg-zinc-50">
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
      <div className="flex min-h-[60vh] items-center justify-center bg-zinc-50 px-4">
        <div className="max-w-md text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-xl font-black text-orange-500">
            !
          </div>

          <h2 className="mt-5 text-2xl font-black text-zinc-900">
            Unable to load restaurants
          </h2>

          <p className="mt-2 text-sm leading-6 text-zinc-500">
            {error instanceof Error
              ? error.message
              : "Something went wrong."}
          </p>

          <button
            type="button"
            onClick={() =>
              window.location.reload()
            }
            className="mt-5 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            Try Again
          </button>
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

      <section className="relative overflow-hidden border-b border-zinc-200 bg-white">

        {/* Background decoration */}

        <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-orange-100/70 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-40 -left-32 h-80 w-80 rounded-full bg-amber-100/50 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

          {/* Heading */}

          <div className="max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-bold text-orange-600">
              <Star
                size={13}
                className="fill-orange-500"
              />

              Discover your next favorite
            </div>

            <h1 className="mt-4 text-3xl font-black tracking-tight text-zinc-900 sm:text-4xl lg:text-5xl">
              Restaurants
            </h1>

            <p className="mt-3 text-sm leading-6 text-zinc-500 sm:text-base">
              Explore amazing restaurants,
              discover delicious cuisines and
              find your perfect meal.
            </p>
          </div>

          {/* =================================================
              SEARCH BAR
          ================================================= */}

          <div className="mt-7">

            <div className="group relative">

              <Search
                size={20}
                className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400 transition group-focus-within:text-orange-500"
              />

              <input
                type="text"
                value={searchTerm}
                onChange={(event) =>
                  handleSearchChange(
                    event.target.value,
                  )
                }
                placeholder="Search restaurants, cuisines or locations..."
                className="h-14 w-full rounded-2xl border border-zinc-200 bg-white pl-12 pr-12 text-sm text-zinc-900 shadow-sm outline-none transition hover:border-zinc-300 focus:border-orange-400 focus:ring-4 focus:ring-orange-100"
              />

              {searchTerm && (
                <button
                  type="button"
                  onClick={() =>
                    handleSearchChange("")
                  }
                  className="absolute right-4 top-1/2 flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full bg-zinc-100 text-zinc-500 transition hover:bg-orange-100 hover:text-orange-600"
                  aria-label="Clear search"
                >
                  <X size={15} />
                </button>
              )}
            </div>
          </div>

          {/* =================================================
              FILTER TOOLBAR
          ================================================= */}

          <div className="mt-6 flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">

            {/* Cuisine */}

            <div className="min-w-0 flex-1">

              <div className="mb-2 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-zinc-400">
                <SlidersHorizontal size={13} />
                Browse by cuisine
              </div>

              <div className="flex gap-2 overflow-x-auto pb-2">
                {cuisines.map((cuisine) => {
                  const active =
                    selectedCuisine ===
                    cuisine;

                  return (
                    <button
                      key={cuisine}
                      type="button"
                      onClick={() =>
                        handleCuisineChange(
                          cuisine,
                        )
                      }
                      className={`flex shrink-0 items-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition ${
                        active
                          ? "bg-orange-500 text-white shadow-md shadow-orange-500/20"
                          : "border border-zinc-200 bg-white text-zinc-600 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                      }`}
                    >
                      {active && (
                        <Check size={14} />
                      )}

                      {cuisine}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Sort */}

            <div
              ref={sortRef}
              className="relative shrink-0"
            >

              <button
                type="button"
                onClick={() =>
                  setSortOpen(
                    (current) => !current,
                  )
                }
                className="flex w-full items-center justify-between gap-3 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-semibold text-zinc-700 shadow-sm transition hover:border-orange-300 hover:bg-orange-50 sm:w-auto"
              >
                <span className="flex items-center gap-2">
                  <Clock3
                    size={16}
                    className="text-orange-500"
                  />

                  {sortLabel}
                </span>

                <ChevronDown
                  size={16}
                  className={`transition ${
                    sortOpen
                      ? "rotate-180"
                      : ""
                  }`}
                />
              </button>

              {sortOpen && (
                <div className="absolute right-0 z-30 mt-2 w-52 overflow-hidden rounded-xl border border-zinc-200 bg-white p-1.5 shadow-xl">

                  <button
                    type="button"
                    onClick={() => {
                      setSortBy("rating");
                      setSortOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm transition ${
                      sortBy === "rating"
                        ? "bg-orange-50 font-bold text-orange-600"
                        : "text-zinc-600 hover:bg-zinc-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Star
                        size={15}
                        className={
                          sortBy ===
                          "rating"
                            ? "fill-orange-500"
                            : ""
                        }
                      />

                      Top Rated
                    </span>

                    {sortBy ===
                      "rating" && (
                      <Check size={15} />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={() => {
                      setSortBy(
                        "delivery",
                      );
                      setSortOpen(false);
                    }}
                    className={`flex w-full items-center justify-between rounded-lg px-3 py-3 text-sm transition ${
                      sortBy ===
                      "delivery"
                        ? "bg-orange-50 font-bold text-orange-600"
                        : "text-zinc-600 hover:bg-zinc-50"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Clock3 size={15} />

                      Fastest Delivery
                    </span>

                    {sortBy ===
                      "delivery" && (
                      <Check size={15} />
                    )}
                  </button>

                </div>
              )}
            </div>
          </div>

          {/* =================================================
              MOBILE FILTER BUTTON
          ================================================= */}

          <button
            type="button"
            onClick={() =>
              setMobileFiltersOpen(
                (current) => !current,
              )
            }
            className="mt-4 flex w-full items-center justify-center gap-2 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm font-bold text-zinc-700 shadow-sm lg:hidden"
          >
            <SlidersHorizontal size={17} />

            {mobileFiltersOpen
              ? "Hide filters"
              : "More filter options"}

            {hasFilters && (
              <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] text-white">
                !
              </span>
            )}
          </button>

          {/* =================================================
              MOBILE SORT
          ================================================= */}

          {mobileFiltersOpen && (
            <div className="mt-3 rounded-2xl border border-zinc-200 bg-zinc-50 p-4 lg:hidden">

              <p className="text-xs font-bold uppercase tracking-wider text-zinc-400">
                Sort restaurants
              </p>

              <div className="mt-3 grid grid-cols-2 gap-2">

                <button
                  type="button"
                  onClick={() =>
                    setSortBy("rating")
                  }
                  className={`rounded-xl px-3 py-3 text-sm font-semibold transition ${
                    sortBy === "rating"
                      ? "bg-orange-500 text-white"
                      : "bg-white text-zinc-600 hover:bg-orange-50"
                  }`}
                >
                  Top Rated
                </button>

                <button
                  type="button"
                  onClick={() =>
                    setSortBy(
                      "delivery",
                    )
                  }
                  className={`rounded-xl px-3 py-3 text-sm font-semibold transition ${
                    sortBy === "delivery"
                      ? "bg-orange-500 text-white"
                      : "bg-white text-zinc-600 hover:bg-orange-50"
                  }`}
                >
                  Fastest
                </button>

              </div>
            </div>
          )}

          {/* =================================================
              ACTIVE FILTERS
          ================================================= */}

          {hasFilters && (
            <div className="mt-5 flex flex-wrap items-center gap-2">

              <span className="text-xs font-semibold text-zinc-400">
                Active filters:
              </span>

              {searchTerm && (
                <span className="inline-flex max-w-full items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-600">
                  Search: "{searchTerm}"
                </span>
              )}

              {selectedCuisine !==
                "All" && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-orange-50 px-3 py-1.5 text-xs font-semibold text-orange-600">
                  {selectedCuisine}

                  <button
                    type="button"
                    onClick={() =>
                      handleCuisineChange(
                        "All",
                      )
                    }
                    className="rounded-full transition hover:text-orange-800"
                    aria-label="Remove cuisine filter"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}

              {sortBy !== "rating" && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-zinc-100 px-3 py-1.5 text-xs font-semibold text-zinc-600">
                  Fastest Delivery

                  <button
                    type="button"
                    onClick={() =>
                      setSortBy("rating")
                    }
                    className="rounded-full hover:text-orange-600"
                    aria-label="Remove sort"
                  >
                    <X size={12} />
                  </button>
                </span>
              )}

              <button
                type="button"
                onClick={clearFilters}
                className="text-xs font-bold text-orange-500 transition hover:text-orange-600"
              >
                Clear all
              </button>
            </div>
          )}
        </div>
      </section>

      {/* =================================================
          RESULTS
      ================================================= */}

      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        <div className="mb-7 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">

          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-orange-500">
              Explore
            </p>

            <h2 className="mt-1 text-xl font-black text-zinc-900 sm:text-2xl">
              {filteredRestaurants.length}{" "}
              {filteredRestaurants.length ===
              1
                ? "Restaurant"
                : "Restaurants"}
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

          {hasFilters && (
            <button
              type="button"
              onClick={clearFilters}
              className="hidden text-sm font-semibold text-orange-500 transition hover:text-orange-600 sm:block"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* =================================================
            GRID
        ================================================= */}

        {filteredRestaurants.length > 0 ? (
          <RestaurantGrid
            restaurants={
              filteredRestaurants
            }
          />
        ) : (
          <div className="rounded-3xl border border-dashed border-zinc-300 bg-white px-6 py-20 text-center">

            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50">
              <Search
                size={26}
                className="text-orange-500"
              />
            </div>

            <h3 className="mt-5 text-xl font-black text-zinc-900">
              No restaurants found
            </h3>

            <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-zinc-500">
              We couldn't find restaurants
              matching your current search
              or filters.
            </p>

            <button
              type="button"
              onClick={clearFilters}
              className="mt-6 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600"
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