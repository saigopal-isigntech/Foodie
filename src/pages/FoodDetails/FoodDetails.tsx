import {
  ArrowLeft,
  Minus,
  Plus,
  ShoppingCart,
  Star,
} from "lucide-react";

import {
  Link,
  useNavigate,
  useParams,
} from "react-router-dom";

import { useState } from "react";

import { useCart } from "@/context/CartContext";
import { useFood } from "@/hooks/useFood";

const FoodDetails = () => {
  const { foodId } = useParams();
  const navigate = useNavigate();

  const [quantity, setQuantity] = useState(1);

  const { addItem } = useCart();

  // Get food from API
  const {
    data: food,
    isLoading,
    isError,
  } = useFood(foodId);

  // Loading state
  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />

          <p className="mt-4 text-sm text-zinc-500">
            Loading food...
          </p>
        </div>
      </div>
    );
  }

  // Error / not found state
  if (isError || !food) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50 px-4">
        <div className="text-center">
          <div className="text-6xl">🍽️</div>

          <h1 className="mt-5 text-2xl font-bold text-zinc-900">
            Food item not found
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            The food item you're looking for doesn't exist.
          </p>

          <Link
            to="/restaurants"
            className="mt-6 inline-flex rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Browse Restaurants
          </Link>
        </div>
      </div>
    );
  }

  const totalPrice = food.price * quantity;

  const handleAddToCart = () => {
    if (!food.isAvailable) {
      return;
    }

    addItem(food, quantity);

    navigate("/cart");
  };

  return (
    <div className="min-h-screen bg-zinc-50">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Back Button */}
        <Link
          to={`/restaurants/${food.restaurantId}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 transition hover:text-orange-500"
        >
          <ArrowLeft size={17} />
          Back to Restaurant
        </Link>

        {/* Food Details Card */}
        <div className="mt-7 grid overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm lg:grid-cols-2">

          {/* ================= IMAGE ================= */}
          <div className="relative h-[350px] sm:h-[450px] lg:h-[600px]">

            <img
              src={food.image}
              alt={food.name}
              className="h-full w-full object-cover"
            />

            {/* Availability */}
            <div className="absolute left-5 top-5">
              <span
                className={`rounded-lg px-3 py-2 text-xs font-bold shadow ${
                  food.isAvailable
                    ? "bg-green-500 text-white"
                    : "bg-red-500 text-white"
                }`}
              >
                {food.isAvailable
                  ? "Available"
                  : "Unavailable"}
              </span>
            </div>

            {/* Veg / Non-Veg */}
            <div className="absolute bottom-5 left-5 flex items-center gap-2 rounded-xl bg-white px-3 py-2 shadow-lg">

              <span
                className={`h-3 w-3 rounded-full ${
                  food.isVeg
                    ? "bg-green-500"
                    : "bg-red-500"
                }`}
              />

              <span className="text-xs font-bold text-zinc-700">
                {food.isVeg
                  ? "Vegetarian"
                  : "Non-Vegetarian"}
              </span>

            </div>
          </div>

          {/* ================= DETAILS ================= */}
          <div className="flex flex-col p-6 sm:p-10">

            {/* Category */}
            <p className="text-sm font-semibold text-orange-500">
              {food.category}
            </p>

            {/* Food Name */}
            <h1 className="mt-2 text-3xl font-black text-zinc-900 sm:text-4xl">
              {food.name}
            </h1>

            {/* Restaurant */}
            <p className="mt-2 text-sm text-zinc-500">
              From{" "}
              <span className="font-semibold text-zinc-700">
                {food.restaurantName}
              </span>
            </p>

            {/* Rating + Veg */}
            <div className="mt-5 flex flex-wrap items-center gap-4">

              {/* Rating */}
              <div className="flex items-center gap-2 rounded-lg bg-yellow-50 px-3 py-2">

                <Star
                  size={17}
                  className="fill-yellow-500 text-yellow-500"
                />

                <span className="text-sm font-bold text-zinc-800">
                  {food.rating}
                </span>

                {food.reviewCount !== undefined && (
                  <span className="text-xs text-zinc-500">
                    ({food.reviewCount} reviews)
                  </span>
                )}

              </div>

              {/* Veg / Non-Veg */}
              <div
                className={`flex items-center gap-2 text-sm font-semibold ${
                  food.isVeg
                    ? "text-green-600"
                    : "text-red-600"
                }`}
              >

                <span
                  className={`h-3 w-3 rounded-full ${
                    food.isVeg
                      ? "bg-green-500"
                      : "bg-red-500"
                  }`}
                />

                {food.isVeg
                  ? "Vegetarian"
                  : "Non-Vegetarian"}

              </div>

            </div>

            {/* Description */}
            <div className="mt-7">

              <h2 className="text-sm font-bold text-zinc-900">
                About this dish
              </h2>

              <p className="mt-2 leading-7 text-zinc-500">
                {food.description}
              </p>

            </div>

            {/* Price */}
            <div className="mt-7 border-y border-zinc-100 py-6">

              <p className="text-sm text-zinc-500">
                Price per item
              </p>

              <p className="mt-1 text-3xl font-black text-zinc-900">
                ₹{food.price}
              </p>

            </div>

            {/* Quantity */}
            <div className="mt-7">

              <p className="text-sm font-bold text-zinc-900">
                Quantity
              </p>

              <div className="mt-3 flex w-fit items-center overflow-hidden rounded-xl border border-zinc-200">

                {/* Decrease */}
                <button
                  type="button"
                  disabled={quantity === 1}
                  onClick={() =>
                    setQuantity((current) =>
                      Math.max(1, current - 1),
                    )
                  }
                  className="flex h-11 w-11 items-center justify-center text-zinc-600 transition hover:bg-zinc-100 disabled:cursor-not-allowed disabled:opacity-40"
                  aria-label="Decrease quantity"
                >
                  <Minus size={17} />
                </button>

                {/* Quantity */}
                <span className="flex h-11 w-12 items-center justify-center border-x border-zinc-200 text-sm font-bold">
                  {quantity}
                </span>

                {/* Increase */}
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => current + 1)
                  }
                  className="flex h-11 w-11 items-center justify-center text-zinc-600 transition hover:bg-zinc-100"
                  aria-label="Increase quantity"
                >
                  <Plus size={17} />
                </button>

              </div>
            </div>

            {/* Total */}
            <div className="mt-7 flex items-center justify-between">

              <span className="text-sm font-semibold text-zinc-500">
                Total
              </span>

              <span className="text-2xl font-black text-orange-500">
                ₹{totalPrice}
              </span>

            </div>

            {/* Add To Cart */}
            <div className="mt-auto pt-8">

              <button
                type="button"
                disabled={!food.isAvailable}
                onClick={handleAddToCart}
                className="flex w-full items-center justify-center gap-3 rounded-xl bg-orange-500 px-5 py-4 text-sm font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-zinc-300"
              >

                <ShoppingCart size={19} />

                {food.isAvailable
                  ? "Add to Cart"
                  : "Currently Unavailable"}

              </button>

            </div>

          </div>
        </div>
      </main>
    </div>
  );
};

export default FoodDetails;