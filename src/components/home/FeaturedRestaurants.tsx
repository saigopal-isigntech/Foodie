import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import RestaurantCard from "@/components/restaurant/RestaurantCard";
import { restaurants } from "@/data/restaurants";

const FeaturedRestaurants = () => {
  const navigate = useNavigate();

  return (
    <section className="bg-white py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
              Top picks
            </p>

            <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
              Featured restaurants
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Handpicked places loved by our food community.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/restaurants")}
            className="hidden items-center gap-1 text-sm font-semibold text-orange-500 transition hover:text-orange-600 sm:flex"
          >
            See all
            <ArrowRight size={16} />
          </button>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {restaurants.slice(0, 6).map((restaurant) => (
            <RestaurantCard
              key={restaurant.id}
              restaurant={restaurant}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FeaturedRestaurants;