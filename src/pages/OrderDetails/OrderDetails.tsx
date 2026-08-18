import {
  ArrowLeft,
  Bike,
  CalendarDays,
  Check,
  Clock3,
  CreditCard,
  MapPin,
  Package,
  Phone,
  Star,
  Truck,
  User,
} from "lucide-react";

import { Link, useParams } from "react-router-dom";

import { type Order } from "@/services/orderService";
import { useOrder } from "@/hooks/useOrders";
const formatCurrency = (value: number) =>
  new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR",
    minimumFractionDigits: 2,
  }).format(value);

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

const getOrderStepIndex = (status: Order["status"]) => {
  switch (status) {
    case "Placed":
      return 0;

    case "Preparing":
      return 2;

    case "Out for Delivery":
      return 5;

    case "Delivered":
      return 6;

    case "Cancelled":
      return -1;

    default:
      return 0;
  }
};

const OrderDetails = () => {
  const { id } = useParams<{ id: string }>();

  const {
    data: order,
    isLoading,
    isError,
    refetch,
  } = useOrder(id);

  // Loading
  if (isLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />

          <p className="mt-4 text-sm font-semibold text-zinc-500">
            Loading order details...
          </p>
        </div>
      </div>
    );
  }

  // Error / Not Found
  if (isError || !order) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50 px-4">
        <div className="text-center">
          <Package
            size={50}
            className="mx-auto text-zinc-300"
          />

          <h1 className="mt-5 text-xl font-black text-zinc-900">
            {isError
              ? "Order unavailable"
              : "Order Not Found"}
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            {isError
              ? "Unable to load order details. Please make sure the mock API is running."
              : "The requested order could not be found."}
          </p>

          <div className="mt-6 flex flex-wrap justify-center gap-3">
            {isError && (
              <button
                type="button"
                onClick={() => refetch()}
                className="rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white hover:bg-orange-600"
              >
                Try Again
              </button>
            )}

            <Link
              to="/orders"
              className="inline-flex items-center gap-2 rounded-xl border border-zinc-200 bg-white px-6 py-3 text-sm font-bold text-zinc-700 hover:border-orange-300 hover:text-orange-500"
            >
              <ArrowLeft size={17} />
              Back to Orders
            </Link>
          </div>
        </div>
      </div>
    );
  }

  const timelineSteps = [
    {
      label: "Order Placed",
      description: "Order received successfully",
      time: "4:10 PM",
    },
    {
      label: "Order Confirmed",
      description: "Restaurant confirmed your order",
      time: "4:12 PM",
    },
    {
      label: "Preparing Food",
      description: "Your food is being prepared",
      time: "4:18 PM",
    },
    {
      label: "Food Packed",
      description: "Your order has been packed",
      time: "4:32 PM",
    },
    {
      label: "Picked Up",
      description: "Delivery partner picked up the order",
      time: "4:38 PM",
    },
    {
      label: "Out for Delivery",
      description: "Your order is on the way",
      time: "Expected by 5:05 PM",
    },
    {
      label: "Delivered",
      description: "Enjoy your meal",
      time:
        order.status === "Delivered"
          ? "5:02 PM"
          : "Waiting for delivery",
    },
  ];

  const currentStepIndex = getOrderStepIndex(
    order.status,
  );

  const partner = order.deliveryPartner ?? {
    name: "Rahul Kumar",
    phone: "+91 98765 43210",
    rating: 4.8,
    vehicleType: "Bike",
    vehicleNumber: "AP 39 AB 1234",
    image: "",
  };

  const estimatedDelivery =
    order.status === "Delivered"
      ? `Delivered at ${
          order.estimatedDelivery ?? "5:02 PM"
        }`
      : order.status === "Cancelled"
        ? "Order Cancelled"
        : `Expected by ${
            order.estimatedDelivery ?? "5:05 PM"
          }`;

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

        {/* Order Header */}
        <div className="mt-7 overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
          <div className="flex flex-col gap-5 border-b border-zinc-100 p-6 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-orange-500">
                Order Details
              </p>

              <h1 className="mt-2 text-3xl font-black text-zinc-900">
                Order #{order.orderNumber}
              </h1>

              <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-zinc-500">
                <span className="flex items-center gap-1">
                  <CalendarDays size={15} />

                  {new Date(
                    order.date,
                  ).toLocaleDateString("en-IN", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </span>

                <span>•</span>

                <span>{order.restaurant}</span>
              </div>
            </div>

            <div className="flex flex-col items-start gap-2 sm:items-end">
              <span
                className={`inline-flex rounded-full px-4 py-2 text-sm font-bold ${getStatusClasses(
                  order.status,
                )}`}
              >
                {order.status}
              </span>

              <div className="text-right">
                <p className="text-xs font-semibold uppercase tracking-wide text-zinc-400">
                  Total amount
                </p>

                <p className="text-2xl font-black text-zinc-900">
                  {formatCurrency(order.total)}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="mt-6 grid gap-6 xl:grid-cols-[minmax(0,1.7fr)_360px]">
          <div className="space-y-6">
            {/* Delivery Status */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                    <Truck size={20} />
                  </div>

                  <div>
                    <h2 className="text-lg font-black text-zinc-900">
                      Food delivery status
                    </h2>

                    <p className="text-sm text-zinc-500">
                      Live order progress
                    </p>
                  </div>
                </div>

                <span className="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1 text-xs font-semibold text-zinc-600">
                  {order.status}
                </span>
              </div>

              {/* Desktop Timeline */}
              <div className="mt-6 hidden lg:block">
                <div className="relative">
                  <div className="absolute left-0 right-0 top-6 h-0.5 bg-zinc-200" />

                  <div className="relative grid grid-cols-7 gap-3">
                    {timelineSteps.map(
                      (step, index) => {
                        const isCompleted =
                          currentStepIndex >= 0 &&
                          index < currentStepIndex;

                        const isCurrent =
                          currentStepIndex >= 0 &&
                          index === currentStepIndex;

                        const isPending =
                          currentStepIndex === -1 ||
                          index > currentStepIndex;

                        return (
                          <div
                            key={step.label}
                            className="flex flex-col items-center text-center"
                          >
                            <div
                              className={`relative z-10 flex h-12 w-12 items-center justify-center rounded-full border-2 ${
                                isCompleted
                                  ? "border-orange-500 bg-orange-500 text-white"
                                  : isCurrent
                                    ? "border-orange-500 bg-orange-100 text-orange-600"
                                    : isPending
                                      ? "border-zinc-200 bg-zinc-100 text-zinc-400"
                                      : "border-zinc-200 bg-zinc-100 text-zinc-400"
                              }`}
                            >
                              {isCompleted ? (
                                <Check size={18} />
                              ) : (
                                <div className="h-2.5 w-2.5 rounded-full bg-current" />
                              )}
                            </div>

                            <p
                              className={`mt-3 text-xs font-bold ${
                                isCompleted || isCurrent
                                  ? "text-zinc-900"
                                  : "text-zinc-400"
                              }`}
                            >
                              {step.label}
                            </p>

                            <p className="mt-1 text-[11px] text-zinc-500">
                              {step.description}
                            </p>

                            <p className="mt-2 text-[11px] font-semibold text-zinc-500">
                              {step.time}
                            </p>
                          </div>
                        );
                      },
                    )}
                  </div>
                </div>
              </div>

              {/* Mobile Timeline */}
              <div className="mt-6 space-y-4 lg:hidden">
                {timelineSteps.map(
                  (step, index) => {
                    const isCompleted =
                      currentStepIndex >= 0 &&
                      index < currentStepIndex;

                    const isCurrent =
                      currentStepIndex >= 0 &&
                      index === currentStepIndex;

                    const isPending =
                      currentStepIndex === -1 ||
                      index > currentStepIndex;

                    return (
                      <div
                        key={step.label}
                        className="flex gap-3"
                      >
                        <div className="flex flex-col items-center">
                          <div
                            className={`flex h-9 w-9 items-center justify-center rounded-full border-2 ${
                              isCompleted
                                ? "border-orange-500 bg-orange-500 text-white"
                                : isCurrent
                                  ? "border-orange-500 bg-orange-100 text-orange-600"
                                  : "border-zinc-200 bg-zinc-100 text-zinc-400"
                            }`}
                          >
                            {isCompleted ? (
                              <Check size={14} />
                            ) : (
                              <div className="h-2 w-2 rounded-full bg-current" />
                            )}
                          </div>

                          {index !==
                            timelineSteps.length - 1 && (
                            <div
                              className={`mt-2 h-9 w-px ${
                                isPending
                                  ? "bg-zinc-200"
                                  : "bg-orange-200"
                              }`}
                            />
                          )}
                        </div>

                        <div className="flex-1 rounded-xl border border-zinc-100 bg-zinc-50 p-3">
                          <div className="flex items-center justify-between gap-2">
                            <p className="font-bold text-zinc-900">
                              {step.label}
                            </p>

                            {isCurrent && (
                              <span className="rounded-full bg-orange-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-orange-600">
                                Current
                              </span>
                            )}
                          </div>

                          <p className="mt-1 text-sm text-zinc-500">
                            {step.description}
                          </p>

                          <p className="mt-2 text-xs font-semibold text-zinc-500">
                            {step.time}
                          </p>
                        </div>
                      </div>
                    );
                  },
                )}
              </div>
            </section>

            {/* Ordered Items */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <Package
                  size={20}
                  className="text-orange-500"
                />

                <h2 className="text-lg font-black text-zinc-900">
                  Ordered Items
                </h2>
              </div>

              <div className="mt-6 divide-y divide-zinc-100">
                {order.items.map(
                  (item, index) => (
                    <div
                      key={`${item.foodId}-${index}`}
                      className="flex gap-4 py-4 first:pt-0 last:pb-0"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-20 w-20 rounded-xl object-cover"
                      />

                      <div className="min-w-0 flex-1">
                        <h3 className="font-bold text-zinc-900">
                          {item.name}
                        </h3>

                        <p className="mt-1 text-sm text-zinc-500">
                          {formatCurrency(item.price)} ×{" "}
                          {item.quantity}
                        </p>

                        <p className="mt-2 text-sm font-semibold text-orange-500">
                          {formatCurrency(
                            item.price *
                              item.quantity,
                          )}
                        </p>
                      </div>
                    </div>
                  ),
                )}
              </div>
            </section>

            {/* Customer Information */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <User
                  size={20}
                  className="text-orange-500"
                />

                <h2 className="text-lg font-black text-zinc-900">
                  Customer Information
                </h2>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">
                <div>
                  <p className="text-xs font-semibold uppercase text-zinc-400">
                    Name
                  </p>

                  <p className="mt-1 font-semibold text-zinc-800">
                    {order.customer.name}
                  </p>
                </div>

                <div>
                  <p className="text-xs font-semibold uppercase text-zinc-400">
                    Mobile
                  </p>

                  <p className="mt-1 flex items-center gap-2 font-semibold text-zinc-800">
                    <Phone size={15} />
                    {order.customer.mobile}
                  </p>
                </div>

                <div className="sm:col-span-2">
                  <p className="text-xs font-semibold uppercase text-zinc-400">
                    Email
                  </p>

                  <p className="mt-1 font-semibold text-zinc-800">
                    {order.customer.email}
                  </p>
                </div>
              </div>
            </section>

            {/* Delivery Address */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <MapPin
                  size={20}
                  className="text-orange-500"
                />

                <h2 className="text-lg font-black text-zinc-900">
                  Delivery Address
                </h2>
              </div>

              <div className="mt-5 rounded-xl bg-zinc-50 p-4">
                <p className="font-semibold text-zinc-800">
                  {order.customer.address}
                </p>

                <p className="mt-1 text-sm text-zinc-500">
                  {order.customer.city},{" "}
                  {order.customer.state} -{" "}
                  {order.customer.pincode}
                </p>
              </div>
            </section>
          </div>

          {/* Right Sidebar */}
          <aside className="space-y-6">
            {/* Estimated Delivery */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <Clock3
                  size={20}
                  className="text-orange-500"
                />

                <h2 className="text-lg font-black text-zinc-900">
                  Estimated Delivery
                </h2>
              </div>

              <div className="mt-5 rounded-2xl bg-orange-50 p-4">
                <p className="text-xs font-semibold uppercase tracking-wide text-orange-500">
                  {order.status === "Delivered"
                    ? "Delivery complete"
                    : order.status === "Cancelled"
                      ? "Status"
                      : "Estimated time"}
                </p>

                <p className="mt-2 text-3xl font-black text-zinc-900">
                  {order.status === "Cancelled"
                    ? "-"
                    : "25–30 min"}
                </p>

                <p className="mt-2 text-sm font-medium text-zinc-600">
                  {estimatedDelivery}
                </p>
              </div>
            </section>

            {/* Delivery Partner */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <Bike
                  size={20}
                  className="text-orange-500"
                />

                <h2 className="text-lg font-black text-zinc-900">
                  Delivery Partner
                </h2>
              </div>

              <div className="mt-5 flex items-center gap-3">
                {partner.image ? (
                  <img
                    src={partner.image}
                    alt={partner.name}
                    className="h-14 w-14 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-100 text-sm font-black text-orange-600">
                    {partner.name
                      .split(" ")
                      .slice(0, 2)
                      .map((part) => part[0])
                      .join("")}
                  </div>
                )}

                <div>
                  <p className="font-black text-zinc-900">
                    {partner.name}
                  </p>

                  <div className="mt-1 flex items-center gap-1 text-sm text-zinc-500">
                    <Star
                      size={14}
                      className="fill-orange-400 text-orange-400"
                    />

                    {partner.rating.toFixed(1)}
                  </div>
                </div>
              </div>

              <div className="mt-5 space-y-3 rounded-xl bg-zinc-50 p-4 text-sm text-zinc-700">
                <div className="flex items-center justify-between gap-3">
                  <span className="text-zinc-500">
                    Vehicle
                  </span>

                  <span className="font-semibold">
                    {partner.vehicleType} •{" "}
                    {partner.vehicleNumber}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className="text-zinc-500">
                    Phone
                  </span>

                  <span className="font-semibold">
                    {partner.phone}
                  </span>
                </div>
              </div>

              <a
                href={`tel:${partner.phone.replace(
                  /\s+/g,
                  "",
                )}`}
                className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
              >
                <Phone size={16} />
                Call Partner
              </a>
            </section>

            {/* Live Tracking */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <MapPin
                    size={18}
                    className="text-orange-500"
                  />

                  <h2 className="text-lg font-black text-zinc-900">
                    Live tracking
                  </h2>
                </div>

                <span className="rounded-full bg-emerald-50 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wide text-emerald-600">
                  Demo
                </span>
              </div>

              <div className="relative mt-5 h-52 overflow-hidden rounded-2xl border border-emerald-100 bg-gradient-to-br from-slate-100 via-emerald-50 to-orange-50">
                <div className="absolute inset-0 bg-[linear-gradient(rgba(148,163,184,0.18)_1px,transparent_1px),linear-gradient(90deg,rgba(148,163,184,0.18)_1px,transparent_1px)] bg-[size:22px_22px]" />

                <svg
                  viewBox="0 0 320 200"
                  className="absolute inset-0 h-full w-full"
                >
                  <path
                    d="M40 140 C90 110, 120 95, 160 120 S240 145, 280 97"
                    fill="none"
                    stroke="#f97316"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="8 8"
                  />
                </svg>

                <div className="absolute left-8 top-10 flex flex-col items-center">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-white shadow-md">
                    <Package size={12} />
                  </div>

                  <span className="mt-1 text-[10px] font-bold text-zinc-700">
                    Restaurant
                  </span>
                </div>

                <div className="absolute left-1/2 top-12 flex -translate-x-1/2 flex-col items-center">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-white shadow-md">
                    <Bike size={12} />
                  </div>

                  <span className="mt-1 text-[10px] font-bold text-zinc-700">
                    Driver
                  </span>
                </div>

                <div className="absolute bottom-8 right-8 flex flex-col items-center">
                  <div className="flex h-6 w-6 items-center justify-center rounded-full bg-emerald-500 text-white shadow-md">
                    <MapPin size={12} />
                  </div>

                  <span className="mt-1 text-[10px] font-bold text-zinc-700">
                    You
                  </span>
                </div>
              </div>

              <div className="mt-4 space-y-2 text-sm">
                <p className="font-semibold text-zinc-800">
                  Delivery partner is approximately{" "}
                  {order.deliveryDistance ?? "2.4 km"} away
                </p>

                <p className="font-medium text-zinc-600">
                  Estimated arrival:{" "}
                  {order.estimatedDelivery ??
                    "5:05 PM"}
                </p>

                <p className="text-xs text-zinc-500">
                  This is a mock demo tracking view and
                  does not provide real GPS or live
                  location data.
                </p>
              </div>
            </section>

            {/* Payment */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <CreditCard
                  size={20}
                  className="text-orange-500"
                />

                <h2 className="text-lg font-black text-zinc-900">
                  Payment
                </h2>
              </div>

              <div className="mt-5 space-y-4 text-sm">
                <div className="rounded-xl bg-zinc-50 p-3">
                  <p className="text-xs font-semibold uppercase text-zinc-400">
                    Payment Method
                  </p>

                  <p className="mt-1 font-bold text-zinc-800">
                    {order.paymentMethod}
                  </p>
                </div>

                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">
                      Subtotal
                    </span>

                    <span className="font-semibold">
                      {formatCurrency(order.subtotal)}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">
                      Delivery Fee
                    </span>

                    <span className="font-semibold">
                      {formatCurrency(
                        order.deliveryFee,
                      )}
                    </span>
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-zinc-500">
                      Tax
                    </span>

                    <span className="font-semibold">
                      {formatCurrency(order.tax)}
                    </span>
                  </div>

                  {order.couponCode &&
                    order.discount !==
                      undefined && (
                      <div className="flex items-center justify-between text-emerald-600">
                        <span className="font-semibold">
                          Coupon ({order.couponCode})
                        </span>

                        <span className="font-semibold">
                          -
                          {formatCurrency(
                            order.discount,
                          )}
                        </span>
                      </div>
                    )}

                  <div className="border-t border-zinc-100 pt-3">
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-zinc-900">
                        Total
                      </span>

                      <span className="text-2xl font-black text-orange-500">
                        {formatCurrency(order.total)}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </aside>
        </div>
      </main>
    </div>
  );
};

export default OrderDetails;