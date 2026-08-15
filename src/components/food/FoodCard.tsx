import { Plus } from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import Rating from "@/components/common/Rating";
import type { Food } from "@/types/food";

interface FoodCardProps {
  food: Food;
}

const FoodCard = ({ food }: FoodCardProps) => {
  const navigate = useNavigate();

  return (
    <article
      onClick={() => navigate(`/food/${food.id}`)}
      className="group cursor-pointer overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-lg"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden">
        <img
          src={food.image}
          alt={food.name}
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Veg / Non-Veg */}
        <div className="absolute left-3 top-3 rounded-md bg-white p-1.5 shadow">
          <span
            className={`block h-3 w-3 rounded-full border-2 ${
              food.isVeg
                ? "border-green-600 bg-green-600"
                : "border-red-600 bg-red-600"
            }`}
          />
        </div>

        {/* Popular */}
        {food.isPopular && (
          <div className="absolute right-3 top-3 rounded-full bg-orange-500 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-white shadow">
            Popular
          </div>
        )}

        {/* View Food Button */}
        <Button
          type="button"
          size="icon"
          onClick={(event) => {
            event.stopPropagation();
            navigate(`/food/${food.id}`);
          }}
          className="absolute bottom-3 right-3 h-10 w-10 rounded-xl bg-white text-orange-500 shadow-lg hover:bg-orange-500 hover:text-white"
          aria-label={`View ${food.name}`}
        >
          <Plus size={20} />
        </Button>
      </div>

      {/* Content */}
      <Link
        to={`/food/${food.id}`}
        onClick={(event) => event.stopPropagation()}
        className="block"
      >
        <div className="p-4">
          <h3 className="line-clamp-1 text-base font-bold text-zinc-900 transition group-hover:text-orange-500">
            {food.name}
          </h3>

          <p className="mt-1 text-xs text-zinc-400">
            {food.restaurantName}
          </p>

          <p className="mt-2 line-clamp-2 text-sm leading-5 text-zinc-500">
            {food.description}
          </p>

          <div className="mt-4 flex items-center justify-between">
            <span className="text-lg font-extrabold text-zinc-900">
              ₹{food.price}
            </span>

            <Rating
              rating={food.rating}
              reviewCount={food.reviewCount}
            />
          </div>
        </div>
      </Link>
    </article>
  );
};

export default FoodCard;