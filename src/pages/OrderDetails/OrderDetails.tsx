import {
  ArrowLeft,
  Check,
  Clock,
  MapPin,
  Package,
  Phone,
  ShoppingBag,
} from "lucide-react";
import { Link, useParams } from "react-router-dom";

interface OrderItem {
  name: string;
  quantity: number;
  price: number;
}

interface Order {
  id: string;
  date: string;
  restaurant: string;
  restaurantPhone: string;
  items: OrderItem[];
  address: string;
  city: string;
  state: string;
  pincode: string;
  total: number;
  status:
    | "Placed"
    | "Preparing"
    | "Out for Delivery"
    | "Delivered"
    | "Cancelled";
  paymentMethod: string;
}

const orders: Order[] = [
  {
    id: "FD1001",
    date: "10 Aug 2026, 01:30 PM",
    restaurant: "Spice Garden",
    restaurantPhone: "+91 98765 43210",
    items: [
      {
        name: "Chicken Biryani",
        quantity: 2,
        price: 249,
      },
      {
        name: "Butter Naan",
        quantity: 2,
        price: 45,
      },
    ],
    address: "H.No 12-34, Main Road",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500001",
    total: 628.95,
    status: "Delivered",
    paymentMethod: "Cash on Delivery",
  },
  {
    id: "FD1002",
    date: "09 Aug 2026, 07:45 PM",
    restaurant: "Urban Tadka",
    restaurantPhone: "+91 91234 56789",
    items: [
      {
        name: "Paneer Butter Masala",
        quantity: 1,
        price: 220,
      },
      {
        name: "Garlic Naan",
        quantity: 2,
        price: 55,
      },
    ],
    address: "Flat 204, Green Residency",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500032",
    total: 388.5,
    status: "Out for Delivery",
    paymentMethod: "UPI",
  },
  {
    id: "FD1003",
    date: "07 Aug 2026, 08:20 PM",
    restaurant: "Burger House",
    restaurantPhone: "+91 99887 76655",
    items: [
      {
        name: "Classic Chicken Burger",
        quantity: 1,
        price: 199,
      },
      {
        name: "French Fries",
        quantity: 1,
        price: 99,
      },
    ],
    address: "Plot 45, Jubilee Hills",
    city: "Hyderabad",
    state: "Telangana",
    pincode: "500033",
    total: 313.9,
    status: "Preparing",
    paymentMethod: "Card",
  },
];

const statusSteps = [
  "Placed",
  "Preparing",
  "Out for Delivery",
  "Delivered",
];

const getCurrentStatusIndex = (
  status: Order["status"],
) => {
  if (status === "Cancelled") {
    return -1;
  }

  return statusSteps.indexOf(status);
};

const OrderDetails = () => {
  const { orderId } = useParams();

  const order = orders.find(
    (item) => item.id === orderId,
  );

  if (!order) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50 px-4">
        <div className="text-center">
          <div className="text-6xl">📦</div>

          <h1 className="mt-5 text-2xl font-black text-zinc-900">
            Order not found
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            We couldn't find the order you're looking
            for.
          </p>

          <Link
            to="/orders"
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            <ArrowLeft size={17} />
            Back to Orders
          </Link>
        </div>
      </div>
    );
  }

  const currentStatusIndex =
    getCurrentStatusIndex(order.status);

  return (
    <div className="min-h-screen bg-zinc-50">
      <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Back */}
        <Link
          to="/orders"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 transition hover:text-orange-500"
        >
          <ArrowLeft size={17} />
          Back to Orders
        </Link>

        {/* Header */}
        <div className="mt-7">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-orange-500">
                Order Details
              </p>

              <h1 className="mt-1 text-3xl font-black text-zinc-900">
                #{order.id}
              </h1>

              <p className="mt-2 text-sm text-zinc-500">
                Placed on {order.date}
              </p>
            </div>

            <div className="flex w-fit items-center gap-2 rounded-full bg-green-50 px-4 py-2 text-sm font-bold text-green-600">
              <span className="h-2.5 w-2.5 rounded-full bg-green-500" />
              {order.status}
            </div>
          </div>
        </div>

        {/* Status Timeline */}
        <section className="mt-8 rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <Clock size={20} />
            </div>

            <div>
              <h2 className="font-black text-zinc-900">
                Order Status
              </h2>

              <p className="text-xs text-zinc-500">
                Track your order progress
              </p>
            </div>
          </div>

          {order.status === "Cancelled" ? (
            <div className="mt-8 rounded-xl bg-red-50 p-5 text-center">
              <p className="font-bold text-red-600">
                This order has been cancelled.
              </p>
            </div>
          ) : (
            <div className="mt-8">
              <div className="grid grid-cols-4">
                {statusSteps.map(
                  (step, index) => {
                    const completed =
                      index <= currentStatusIndex;

                    return (
                      <div
                        key={step}
                        className="relative flex flex-col items-center"
                      >
                        {/* Connecting line */}
                        {index <
                          statusSteps.length - 1 && (
                          <div
                            className={`absolute left-1/2 top-5 h-0.5 w-full ${
                              index <
                              currentStatusIndex
                                ? "bg-orange-500"
                                : "bg-zinc-200"
                            }`}
                          />
                        )}

                        {/* Circle */}
                        <div
                          className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full ${
                            completed
                              ? "bg-orange-500 text-white"
                              : "bg-zinc-100 text-zinc-400"
                          }`}
                        >
                          {completed ? (
                            <Check size={18} />
                          ) : (
                            <span className="text-xs font-bold">
                              {index + 1}
                            </span>
                          )}
                        </div>

                        {/* Label */}
                        <p
                          className={`mt-3 text-center text-[10px] font-bold sm:text-xs ${
                            completed
                              ? "text-zinc-900"
                              : "text-zinc-400"
                          }`}
                        >
                          {step}
                        </p>
                      </div>
                    );
                  },
                )}
              </div>
            </div>
          )}
        </section>

        {/* Main Content */}
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">

          {/* Left */}
          <div className="space-y-8">

            {/* Restaurant */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <div className="flex items-center gap-4">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                    <ShoppingBag size={22} />
                  </div>

                  <div>
                    <p className="text-xs text-zinc-500">
                      Restaurant
                    </p>

                    <h2 className="mt-1 font-black text-zinc-900">
                      {order.restaurant}
                    </h2>
                  </div>
                </div>

                <a
                  href={`tel:${order.restaurantPhone}`}
                  className="inline-flex w-fit items-center gap-2 rounded-xl border border-zinc-200 px-4 py-2.5 text-sm font-semibold text-zinc-700 transition hover:border-orange-300 hover:text-orange-500"
                >
                  <Phone size={16} />
                  Contact
                </a>
              </div>
            </section>

            {/* Ordered Items */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                  <Package size={20} />
                </div>

                <div>
                  <h2 className="font-black text-zinc-900">
                    Ordered Items
                  </h2>

                  <p className="text-xs text-zinc-500">
                    {order.items.length} items in this
                    order
                  </p>
                </div>
              </div>

              <div className="mt-6 divide-y divide-zinc-100">
                {order.items.map(
                  (item, index) => (
                    <div
                      key={`${order.id}-${index}`}
                      className="flex items-center justify-between gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-zinc-100 text-xs font-bold text-zinc-600">
                          {item.quantity}×
                        </div>

                        <div>
                          <p className="text-sm font-bold text-zinc-800">
                            {item.name}
                          </p>

                          <p className="mt-1 text-xs text-zinc-500">
                            ₹{item.price} each
                          </p>
                        </div>
                      </div>

                      <p className="text-sm font-black text-zinc-900">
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
            </section>

            {/* Delivery Address */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                  <MapPin size={20} />
                </div>

                <div>
                  <h2 className="font-black text-zinc-900">
                    Delivery Address
                  </h2>

                  <p className="text-xs text-zinc-500">
                    Your order will be delivered here
                  </p>
                </div>
              </div>

              <div className="mt-5 rounded-xl bg-zinc-50 p-4">
                <p className="text-sm font-semibold leading-6 text-zinc-800">
                  {order.address}
                  <br />
                  {order.city}, {order.state}
                  <br />
                  {order.pincode}
                </p>
              </div>
            </section>
          </div>

          {/* Right Summary */}
          <aside className="h-fit rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">

            <h2 className="text-lg font-black text-zinc-900">
              Payment Summary
            </h2>

            <div className="mt-6 space-y-4">

              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">
                  Items
                </span>

                <span className="font-semibold text-zinc-800">
                  {order.items.reduce(
                    (sum, item) =>
                      sum + item.quantity,
                    0,
                  )}
                </span>
              </div>

              <div className="flex justify-between text-sm">
                <span className="text-zinc-500">
                  Payment Method
                </span>

                <span className="text-right font-semibold text-zinc-800">
                  {order.paymentMethod}
                </span>
              </div>

              <div className="border-t border-zinc-100 pt-5">
                <div className="flex items-center justify-between">
                  <span className="font-bold text-zinc-900">
                    Total Amount
                  </span>

                  <span className="text-2xl font-black text-orange-500">
                    ₹{order.total.toFixed(2)}
                  </span>
                </div>
              </div>
            </div>

            <Link
              to="/restaurants"
              className="mt-7 flex w-full items-center justify-center rounded-xl bg-orange-500 px-5 py-3.5 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              Order More Food
            </Link>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default OrderDetails;