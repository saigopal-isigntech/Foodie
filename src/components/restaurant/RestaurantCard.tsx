import { MapPin, Star, Clock } from "lucide-react";
import type { Restaurant } from "@/types/restaurant";

import { Link } from "react-router-dom";

interface RestaurantCardProps {
  restaurant: Restaurant;
}

const RestaurantCard = ({
  restaurant,
}: RestaurantCardProps) => {
  return (
    <Link to={`/restaurants/${restaurant.id}`}>
      <div className="group overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
        
        {/* Image */}
        <div className="relative h-48 overflow-hidden">
          <img
            src={restaurant.image}
            alt={restaurant.name}
            className="h-full w-full object-cover transition duration-300 group-hover:scale-105"
          />

          {/* Open / Closed */}
          <div className="absolute left-3 top-3">
            <span
              className={`rounded-full px-3 py-1 text-xs font-semibold ${
                restaurant.isOpen
                  ? "bg-green-100 text-green-700"
                  : "bg-red-100 text-red-700"
              }`}
            >
              {restaurant.isOpen ? "Open" : "Closed"}
            </span>
          </div>

          {/* Rating */}
          <div className="absolute bottom-3 right-3 flex items-center gap-1 rounded-lg bg-white px-2 py-1 text-sm font-semibold shadow">
            <Star
              size={14}
              className="fill-yellow-400 text-yellow-400"
            />
            {restaurant.rating}
          </div>
        </div>

        {/* Content */}
        <div className="p-4">
          <h3 className="text-lg font-bold text-zinc-900">
            {restaurant.name}
          </h3>

          <p className="mt-1 text-sm text-zinc-500">
            {restaurant.cuisine}
          </p>

          <div className="mt-4 space-y-2 text-sm text-zinc-500">
            <div className="flex items-center gap-2">
              <Clock size={15} className="text-orange-500" />
              <span>{restaurant.deliveryTime}</span>
            </div>

            <div className="flex items-center gap-2">
              <MapPin size={15} className="text-orange-500" />
              <span>{restaurant.location}</span>
            </div>

            <div className="font-medium text-zinc-700">
              {restaurant.priceRange}
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;