import { useEffect, useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Package,
  ShoppingBag,
} from "lucide-react";
import { Link } from "react-router-dom";

import {
  getOrders,
  type Order,
} from "@/services/orderService";

const getStatusClasses = (status: Order["status"]) => {
  switch (status) {
    case "Delivered":
      return "bg-green-50 text-green-600";

    case "Out for Delivery":
      return "bg-blue-50 text-blue-600";

    case "Preparing":
      return "bg-yellow-50 text-yellow-600";

    case "Placed":
      return "bg-orange-50 text-orange-600";

    case "Cancelled":
      return "bg-red-50 text-red-600";

    default:
      return "bg-zinc-50 text-zinc-600";
  }
};

const Orders = () => {
  const [orders, setOrders] = useState<Order[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadOrders = async () => {
      try {
        setIsLoading(true);

        const data = await getOrders();

        setOrders(data);
      } catch (error) {
        console.error("Failed to load orders:", error);

        setError(
          "Unable to load orders. Please make sure the mock API is running.",
        );
      } finally {
        setIsLoading(false);
      }
    };

    loadOrders();
  }, []);

  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />

          <p className="mt-4 text-sm font-semibold text-zinc-500">
            Loading orders...
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50 px-4">
        <div className="text-center">
          <ShoppingBag
            size={50}
            className="mx-auto text-red-300"
          />

          <h1 className="mt-5 text-xl font-black text-zinc-900">
            Unable to load orders
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            {error}
          </p>

          <button
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50">
      <main className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">

        {/* Header */}
        <div>
          <p className="text-sm font-semibold text-orange-500">
            Your Foodie journey
          </p>

          <h1 className="mt-1 text-3xl font-black text-zinc-900">
            My Orders
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Track and view all your previous orders.
          </p>
        </div>

        {/* Empty State */}
        {orders.length === 0 && (
          <div className="mt-10 rounded-2xl border border-zinc-200 bg-white px-6 py-16 text-center">
            <ShoppingBag
              size={45}
              className="mx-auto text-zinc-300"
            />

            <h2 className="mt-5 text-xl font-black text-zinc-900">
              No orders yet
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Your completed orders will appear here.
            </p>

            <Link
              to="/restaurants"
              className="mt-6 inline-flex rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600"
            >
              Start Ordering
            </Link>
          </div>
        )}

        {/* Orders */}
        {orders.length > 0 && (
          <div className="mt-8 space-y-5">
            {orders.map((order) => (
              <article
                key={order.id ?? order.orderNumber}
                className="overflow-hidden rounded-2xl border border-zinc-200 bg-white shadow-sm transition hover:shadow-md"
              >

                {/* Top */}
                <div className="flex flex-col gap-4 border-b border-zinc-100 p-5 sm:flex-row sm:items-center sm:justify-between">

                  <div className="flex items-center gap-4">

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                      <ShoppingBag size={22} />
                    </div>

                    <div>
                      <div className="flex flex-wrap items-center gap-2">

                        <h2 className="font-black text-zinc-900">
                          Order #{order.orderNumber}
                        </h2>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-bold ${getStatusClasses(
                            order.status,
                          )}`}
                        >
                          {order.status}
                        </span>

                      </div>

                      <div className="mt-1 flex flex-wrap items-center gap-3 text-xs text-zinc-500">

                        <span className="flex items-center gap-1">
                          <CalendarDays size={14} />

                          {new Date(
                            order.date,
                          ).toLocaleDateString("en-IN", {
                            day: "2-digit",
                            month: "short",
                            year: "numeric",
                          })}
                        </span>

                        <span>•</span>

                        <span>
                          {order.restaurant}
                        </span>

                      </div>
                    </div>
                  </div>

                  <Link
                    to={`/orders/${order.id}`}
                    className="inline-flex items-center justify-center gap-2 rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:border-orange-300 hover:text-orange-500"
                  >
                    View Details
                    <ArrowRight size={16} />
                  </Link>
                </div>

                {/* Items */}
                <div className="p-5">

                  <div className="flex items-center gap-2 text-sm font-bold text-zinc-800">
                    <Package
                      size={17}
                      className="text-orange-500"
                    />

                    Items
                  </div>

                  <div className="mt-4 divide-y divide-zinc-100">

                    {order.items.map(
                      (item, index) => (
                        <div
                          key={`${order.orderNumber}-${index}`}
                          className="flex items-center justify-between py-3 first:pt-0 last:pb-0"
                        >

                          <div className="flex items-center gap-3">

                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-12 w-12 rounded-lg object-cover"
                            />

                            <div>
                              <p className="text-sm font-semibold text-zinc-800">
                                {item.name}
                              </p>

                              <p className="mt-1 text-xs text-zinc-500">
                                Quantity:{" "}
                                {item.quantity}
                              </p>
                            </div>

                          </div>

                          <p className="text-sm font-bold text-zinc-900">
                            ₹
                            {(
                              item.price *
                              item.quantity
                            ).toFixed(2)}
                          </p>

                        </div>
                      ),
                    )}

                  </div>

                  {/* Total */}
                  <div className="mt-5 flex items-center justify-between border-t border-zinc-100 pt-5">

                    <span className="text-sm font-semibold text-zinc-500">
                      Total Amount
                    </span>

                    <span className="text-xl font-black text-orange-500">
                      ₹{order.total.toFixed(2)}
                    </span>

                  </div>

                </div>
              </article>
            ))}
          </div>
        )}

      </main>
    </div>
  );
};

export default Orders;