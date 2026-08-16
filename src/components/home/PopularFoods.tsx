import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import FoodCard from "@/components/food/FoodCard";
import { useFoods } from "@/hooks/useFoods";

const PopularFoods = () => {
  const navigate = useNavigate();

  const {
    data: foods = [],
    isLoading,
    isError,
  } = useFoods();

  const popularFoods = foods.filter(
    (food) => food.isPopular,
  );

  // Loading state
  if (isLoading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-7">
          <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
            Fan favorites
          </p>

          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Popular dishes
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            Loading popular dishes...
          </p>
        </div>

        <div className="flex min-h-[200px] items-center justify-center">
          <div className="h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />
        </div>
      </section>
    );
  }

  // Error state
  if (isError) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="rounded-2xl border border-red-200 bg-red-50 p-8 text-center">
          <p className="font-semibold text-red-600">
            Failed to load popular dishes.
          </p>

          <p className="mt-2 text-sm text-red-500">
            Please make sure the mock API server is running.
          </p>
        </div>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
            Fan favorites
          </p>

          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Popular dishes
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            The dishes everyone is talking about.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/restaurants")}
          className="hidden items-center gap-1 text-sm font-semibold text-orange-500 transition hover:text-orange-600 sm:flex"
        >
          Explore more
          <ArrowRight size={16} />
        </button>
      </div>

      {popularFoods.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popularFoods.slice(0, 8).map((food) => (
            <FoodCard
              key={food.id}
              food={food}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-12 text-center">
          <div className="text-4xl">🍽️</div>

          <h3 className="mt-4 font-bold text-zinc-900">
            No popular dishes found
          </h3>

          <p className="mt-2 text-sm text-zinc-500">
            There are currently no popular dishes available.
          </p>
        </div>
      )}
    </section>
  );
};

export default PopularFoods;