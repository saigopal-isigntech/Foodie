import {
  Minus,
  Plus,
  ShoppingBag,
  Trash2,
} from "lucide-react";
import { Link } from "react-router-dom";

import { useCart } from "@/context/CartContext";

const Cart = () => {
  const {
    items,
    increaseQuantity,
    decreaseQuantity,
    removeItem,
    clearCart,
    subtotal,
    deliveryFee,
    tax,
    total,
  } = useCart();

  if (items.length === 0) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50 px-4">
        <div className="text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-50">
            <ShoppingBag
              size={35}
              className="text-orange-500"
            />
          </div>

          <h1 className="mt-6 text-2xl font-black text-zinc-900">
            Your cart is empty
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Add some delicious food to your cart.
          </p>

          <Link
            to="/restaurants"
            className="mt-6 inline-flex rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            Explore Restaurants
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        <div>
          <p className="text-sm font-semibold text-orange-500">
            Your order
          </p>

          <h1 className="mt-1 text-3xl font-black text-zinc-900">
            Shopping Cart
          </h1>
        </div>

        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]">

          {/* Cart Items */}
          <div className="space-y-4">
            {items.map((item) => (
              <div
                key={item.food.id}
                className="flex gap-4 rounded-2xl border border-zinc-200 bg-white p-4 shadow-sm"
              >
                <img
                  src={item.food.image}
                  alt={item.food.name}
                  className="h-24 w-24 shrink-0 rounded-xl object-cover"
                />

                <div className="min-w-0 flex-1">

                  <div className="flex justify-between gap-3">
                    <div>
                      <h2 className="font-bold text-zinc-900">
                        {item.food.name}
                      </h2>

                      <p className="mt-1 text-xs text-zinc-500">
                        {item.food.restaurantName}
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() =>
                        removeItem(item.food.id)
                      }
                      className="text-zinc-400 transition hover:text-red-500"
                      aria-label={`Remove ${item.food.name}`}
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>

                  <div className="mt-5 flex items-center justify-between">

                    {/* Quantity */}
                    <div className="flex items-center overflow-hidden rounded-lg border border-zinc-200">

                      <button
                        type="button"
                        onClick={() =>
                          decreaseQuantity(
                            item.food.id,
                          )
                        }
                        className="flex h-9 w-9 items-center justify-center transition hover:bg-zinc-100"
                      >
                        <Minus size={15} />
                      </button>

                      <span className="flex h-9 w-9 items-center justify-center border-x border-zinc-200 text-sm font-bold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() =>
                          increaseQuantity(
                            item.food.id,
                          )
                        }
                        className="flex h-9 w-9 items-center justify-center transition hover:bg-zinc-100"
                      >
                        <Plus size={15} />
                      </button>

                    </div>

                    <p className="font-black text-zinc-900">
                      ₹
                      {(
                        item.food.price *
                        item.quantity
                      ).toFixed(2)}
                    </p>
                  </div>
                </div>
              </div>
            ))}

            <button
              type="button"
              onClick={clearCart}
              className="text-sm font-semibold text-red-500 transition hover:text-red-600"
            >
              Clear Cart
            </button>
          </div>

          {/* Order Summary */}
          <div className="h-fit rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">

            <h2 className="text-lg font-black text-zinc-900">
              Order Summary
            </h2>

            <div className="mt-6 space-y-4 text-sm">

              <div className="flex justify-between">
                <span className="text-zinc-500">
                  Subtotal
                </span>

                <span className="font-semibold">
                  ₹{subtotal.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-500">
                  Delivery Fee
                </span>

                <span className="font-semibold">
                  ₹{deliveryFee.toFixed(2)}
                </span>
              </div>

              <div className="flex justify-between">
                <span className="text-zinc-500">
                  Tax
                </span>

                <span className="font-semibold">
                  ₹{tax.toFixed(2)}
                </span>
              </div>

              <div className="border-t border-zinc-100 pt-4">
                <div className="flex justify-between">
                  <span className="font-bold text-zinc-900">
                    Total
                  </span>

                  <span className="text-xl font-black text-orange-500">
                    ₹{total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <Link
              to="/checkout"
              className="mt-7 flex w-full items-center justify-center rounded-xl bg-orange-500 px-5 py-4 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
};

export default Cart;