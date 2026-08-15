import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import FoodCard from "@/components/food/FoodCard";
import { foods } from "@/data/foods";

const PopularFoods = () => {
  const navigate = useNavigate();

  const popularFoods = foods.filter(
    (food) => food.isPopular,
  );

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

      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {popularFoods.slice(0, 8).map((food) => (
          <FoodCard key={food.id} food={food} />
        ))}
      </div>
    </section>
  );
};

export default PopularFoods;