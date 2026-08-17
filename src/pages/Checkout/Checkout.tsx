import { useMemo, useState } from "react";
import {
  ArrowLeft,
  CreditCard,
  MapPin,
  Smartphone,
} from "lucide-react";
import { Link, useNavigate } from "react-router-dom";

import { useCart } from "@/context/CartContext";
import { createOrder } from "@/services/orderService";
import { applyCoupon } from "@/utils/coupons";

interface FormData {
  name: string;
  mobile: string;
  email: string;
  address: string;
  city: string;
  state: string;
  pincode: string;
  paymentMethod: string;
}

interface FormErrors {
  name?: string;
  mobile?: string;
  email?: string;
  address?: string;
  city?: string;
  state?: string;
  pincode?: string;
  paymentMethod?: string;
}

const Checkout = () => {
  const navigate = useNavigate();

  const {
    items,
    subtotal,
    deliveryFee,
    tax,
    clearCart,
  } = useCart();

  const [formData, setFormData] = useState<FormData>({
    name: "",
    mobile: "",
    email: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    paymentMethod: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [couponCode, setCouponCode] = useState("");
  const [appliedCoupon, setAppliedCoupon] = useState<string | null>(null);
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");

  const finalTotal = useMemo(() => {
    const calculatedTotal = subtotal + deliveryFee + tax - discount;
    return Math.max(0, calculatedTotal);
  }, [subtotal, deliveryFee, tax, discount]);

  // Redirect if cart is empty
  if (items.length === 0) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50 px-4">
        <div className="text-center">
          <div className="text-6xl">🛒</div>

          <h1 className="mt-5 text-2xl font-black text-zinc-900">
            Your cart is empty
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Add some delicious food before checkout.
          </p>

          <Link
            to="/restaurants"
            className="mt-6 inline-flex rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            Browse Restaurants
          </Link>
        </div>
      </div>
    );
  }

  const handleApplyCoupon = () => {
    const trimmedCode = couponCode.trim();

    if (!trimmedCode) {
      setCouponError("Invalid coupon code");
      setAppliedCoupon(null);
      setDiscount(0);
      return;
    }

    const result = applyCoupon(trimmedCode, subtotal);

    if (!result.valid) {
      setCouponError("Invalid coupon code");
      setAppliedCoupon(null);
      setDiscount(0);
      return;
    }

    setCouponError("");
    setAppliedCoupon(result.code);
    setDiscount(result.discount);
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setCouponCode("");
    setCouponError("");
    setDiscount(0);
  };

  // Handle input changes
  const handleChange = (
    event: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = event.target;

    setFormData((current) => ({
      ...current,
      [name]: value,
    }));

    if (errors[name as keyof FormErrors]) {
      setErrors((current) => ({
        ...current,
        [name]: "",
      }));
    }
  };

  // Validate form
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    if (!formData.name.trim()) {
      newErrors.name = "Name is required";
    }

    if (!formData.mobile.trim()) {
      newErrors.mobile = "Mobile number is required";
    } else if (!/^[6-9]\d{9}$/.test(formData.mobile)) {
      newErrors.mobile = "Enter a valid 10-digit mobile number";
    }

    if (!formData.email.trim()) {
      newErrors.email = "Email is required";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)
    ) {
      newErrors.email = "Enter a valid email address";
    }

    if (!formData.address.trim()) {
      newErrors.address = "Address is required";
    }

    if (!formData.city.trim()) {
      newErrors.city = "City is required";
    }

    if (!formData.state.trim()) {
      newErrors.state = "State is required";
    }

    if (!formData.pincode.trim()) {
      newErrors.pincode = "Pincode is required";
    } else if (!/^\d{6}$/.test(formData.pincode)) {
      newErrors.pincode = "Enter a valid 6-digit pincode";
    }

    if (!formData.paymentMethod) {
      newErrors.paymentMethod = "Please select a payment method";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  // Place order
  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>,
  ) => {
    event.preventDefault();

    const isValid = validateForm();

    if (!isValid) {
      return;
    }

    setIsSubmitting(true);

    try {
      // Create unique order number
      const orderNumber = `FD${Date.now()}`;

      // Create order object
      const newOrder = {
        orderNumber,
        date: new Date().toISOString(),
        restaurant:
          items[0]?.food.restaurantName || "Foodie Restaurant",

        items: items.map((item) => ({
          foodId: item.food.id,
          name: item.food.name,
          quantity: item.quantity,
          price: item.food.price,
          image: item.food.image,
        })),

        subtotal,
        deliveryFee,
        tax,
        couponCode: appliedCoupon ?? undefined,
        discount: discount > 0 ? discount : undefined,
        total: finalTotal,

        status: "Placed" as const,

        customer: {
          name: formData.name,
          mobile: formData.mobile,
          email: formData.email,
          address: formData.address,
          city: formData.city,
          state: formData.state,
          pincode: formData.pincode,
        },

        paymentMethod: formData.paymentMethod,
      };

      // Save order to mock API
      await createOrder(newOrder);

      // Clear cart after successful order
      clearCart();

      // Go to orders page
      navigate("/orders");
    } catch (error) {
      console.error("Failed to place order:", error);

      alert(
        "Something went wrong while placing your order. Please try again.",
      );
    } finally {
      setIsSubmitting(false);
    }
  };
  return (
    <div className="min-h-screen bg-zinc-50">
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">

        {/* Back */}
        <Link
          to="/cart"
          className="inline-flex items-center gap-2 text-sm font-semibold text-zinc-600 transition hover:text-orange-500"
        >
          <ArrowLeft size={17} />
          Back to Cart
        </Link>

        {/* Heading */}
        <div className="mt-7">
          <p className="text-sm font-semibold text-orange-500">
            Almost there
          </p>

          <h1 className="mt-1 text-3xl font-black text-zinc-900">
            Checkout
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Enter your details to complete your order.
          </p>
        </div>

        <form
          onSubmit={handleSubmit}
          className="mt-8 grid gap-8 lg:grid-cols-[1fr_380px]"
        >
          {/* FORM */}
          <div className="space-y-6">

            {/* Customer Information */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                  <Smartphone size={20} />
                </div>

                <div>
                  <h2 className="font-black text-zinc-900">
                    Customer Information
                  </h2>

                  <p className="text-xs text-zinc-500">
                    Enter your contact details
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-5 sm:grid-cols-2">

                {/* Name */}
                <div className="sm:col-span-2">
                  <label
                    htmlFor="name"
                    className="mb-2 block text-sm font-semibold text-zinc-700"
                  >
                    Full Name
                  </label>

                  <input
                    id="name"
                    name="name"
                    type="text"
                    value={formData.name}
                    onChange={handleChange}
                    placeholder="Enter your full name"
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${errors.name
                        ? "border-red-400 focus:ring-red-100"
                        : "border-zinc-200 focus:border-orange-400 focus:ring-orange-100"
                      }`}
                  />

                  {errors.name && (
                    <p className="mt-1 text-xs font-medium text-red-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Mobile */}
                <div>
                  <label
                    htmlFor="mobile"
                    className="mb-2 block text-sm font-semibold text-zinc-700"
                  >
                    Mobile Number
                  </label>

                  <input
                    id="mobile"
                    name="mobile"
                    type="tel"
                    value={formData.mobile}
                    onChange={handleChange}
                    placeholder="10-digit mobile number"
                    maxLength={10}
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${errors.mobile
                        ? "border-red-400 focus:ring-red-100"
                        : "border-zinc-200 focus:border-orange-400 focus:ring-orange-100"
                      }`}
                  />

                  {errors.mobile && (
                    <p className="mt-1 text-xs font-medium text-red-500">
                      {errors.mobile}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div>
                  <label
                    htmlFor="email"
                    className="mb-2 block text-sm font-semibold text-zinc-700"
                  >
                    Email Address
                  </label>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="you@example.com"
                    className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${errors.email
                        ? "border-red-400 focus:ring-red-100"
                        : "border-zinc-200 focus:border-orange-400 focus:ring-orange-100"
                      }`}
                  />

                  {errors.email && (
                    <p className="mt-1 text-xs font-medium text-red-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>
            </section>

            {/* Delivery Information */}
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
                    Where should we deliver your order?
                  </p>
                </div>
              </div>

              <div className="mt-6 space-y-5">

                {/* Address */}
                <div>
                  <label
                    htmlFor="address"
                    className="mb-2 block text-sm font-semibold text-zinc-700"
                  >
                    Address
                  </label>

                  <textarea
                    id="address"
                    name="address"
                    rows={3}
                    value={formData.address}
                    onChange={handleChange}
                    placeholder="House no, street, area"
                    className={`w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${errors.address
                        ? "border-red-400 focus:ring-red-100"
                        : "border-zinc-200 focus:border-orange-400 focus:ring-orange-100"
                      }`}
                  />

                  {errors.address && (
                    <p className="mt-1 text-xs font-medium text-red-500">
                      {errors.address}
                    </p>
                  )}
                </div>

                <div className="grid gap-5 sm:grid-cols-3">

                  {/* City */}
                  <div>
                    <label
                      htmlFor="city"
                      className="mb-2 block text-sm font-semibold text-zinc-700"
                    >
                      City
                    </label>

                    <input
                      id="city"
                      name="city"
                      type="text"
                      value={formData.city}
                      onChange={handleChange}
                      placeholder="Hyderabad"
                      className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${errors.city
                          ? "border-red-400 focus:ring-red-100"
                          : "border-zinc-200 focus:border-orange-400 focus:ring-orange-100"
                        }`}
                    />

                    {errors.city && (
                      <p className="mt-1 text-xs font-medium text-red-500">
                        {errors.city}
                      </p>
                    )}
                  </div>

                  {/* State */}
                  <div>
                    <label
                      htmlFor="state"
                      className="mb-2 block text-sm font-semibold text-zinc-700"
                    >
                      State
                    </label>

                    <input
                      id="state"
                      name="state"
                      type="text"
                      value={formData.state}
                      onChange={handleChange}
                      placeholder="Telangana"
                      className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${errors.state
                          ? "border-red-400 focus:ring-red-100"
                          : "border-zinc-200 focus:border-orange-400 focus:ring-orange-100"
                        }`}
                    />

                    {errors.state && (
                      <p className="mt-1 text-xs font-medium text-red-500">
                        {errors.state}
                      </p>
                    )}
                  </div>

                  {/* Pincode */}
                  <div>
                    <label
                      htmlFor="pincode"
                      className="mb-2 block text-sm font-semibold text-zinc-700"
                    >
                      Pincode
                    </label>

                    <input
                      id="pincode"
                      name="pincode"
                      type="text"
                      inputMode="numeric"
                      maxLength={6}
                      value={formData.pincode}
                      onChange={handleChange}
                      placeholder="500001"
                      className={`w-full rounded-xl border px-4 py-3 text-sm outline-none transition focus:ring-2 ${errors.pincode
                          ? "border-red-400 focus:ring-red-100"
                          : "border-zinc-200 focus:border-orange-400 focus:ring-orange-100"
                        }`}
                    />

                    {errors.pincode && (
                      <p className="mt-1 text-xs font-medium text-red-500">
                        {errors.pincode}
                      </p>
                    )}
                  </div>
                </div>
              </div>
            </section>

            {/* Coupon */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                  <CreditCard size={20} />
                </div>

                <div>
                  <h2 className="font-black text-zinc-900">
                    Have a Coupon?
                  </h2>

                  <p className="text-xs text-zinc-500">
                    Apply a valid promo code instantly
                  </p>
                </div>
              </div>

              <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                <input
                  type="text"
                  value={couponCode}
                  onChange={(event) => setCouponCode(event.target.value)}
                  placeholder="Enter coupon code"
                  className="w-full rounded-xl border border-zinc-200 px-4 py-3 text-sm outline-none transition focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
                />
                <button
                  type="button"
                  onClick={handleApplyCoupon}
                  className="rounded-xl bg-orange-500 px-4 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
                >
                  Apply
                </button>
              </div>

              {couponError && (
                <p className="mt-3 text-sm font-medium text-red-500">
                  {couponError}
                </p>
              )}

              {appliedCoupon && (
                <div className="mt-4 rounded-xl border border-emerald-200 bg-emerald-50 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-wide text-emerald-700">
                        Coupon Applied
                      </p>
                      <p className="mt-1 text-sm font-bold text-zinc-900">
                        {appliedCoupon}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleRemoveCoupon}
                      className="text-sm font-semibold text-red-500 transition hover:text-red-600"
                    >
                      Remove
                    </button>
                  </div>

                  <p className="mt-2 text-sm text-emerald-700">
                    ✓ Coupon {appliedCoupon} applied
                  </p>
                  <p className="mt-1 text-sm text-emerald-700">
                    You saved ₹{discount.toFixed(2)}
                  </p>
                </div>
              )}
            </section>

            {/* Payment */}
            <section className="rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                  <CreditCard size={20} />
                </div>

                <div>
                  <h2 className="font-black text-zinc-900">
                    Payment Method
                  </h2>

                  <p className="text-xs text-zinc-500">
                    Select how you want to pay
                  </p>
                </div>
              </div>

              <div className="mt-6 grid gap-3 sm:grid-cols-3">

                {/* COD */}
                <label
                  className={`cursor-pointer rounded-xl border p-4 transition ${formData.paymentMethod === "Cash on Delivery"
                      ? "border-orange-500 bg-orange-50"
                      : "border-zinc-200 hover:border-orange-300"
                    }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Cash on Delivery"
                    checked={
                      formData.paymentMethod === "Cash on Delivery"
                    }
                    onChange={handleChange}
                    className="sr-only"
                  />

                  <div className="text-2xl">💵</div>

                  <p className="mt-2 text-sm font-bold text-zinc-900">
                    Cash on Delivery
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    Pay when delivered
                  </p>
                </label>

                {/* Card */}
                <label
                  className={`cursor-pointer rounded-xl border p-4 transition ${formData.paymentMethod === "Card"
                      ? "border-orange-500 bg-orange-50"
                      : "border-zinc-200 hover:border-orange-300"
                    }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="Card"
                    checked={formData.paymentMethod === "Card"}
                    onChange={handleChange}
                    className="sr-only"
                  />

                  <div className="text-2xl">💳</div>

                  <p className="mt-2 text-sm font-bold text-zinc-900">
                    Card
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    Credit / Debit Card
                  </p>
                </label>

                {/* UPI */}
                <label
                  className={`cursor-pointer rounded-xl border p-4 transition ${formData.paymentMethod === "UPI"
                      ? "border-orange-500 bg-orange-50"
                      : "border-zinc-200 hover:border-orange-300"
                    }`}
                >
                  <input
                    type="radio"
                    name="paymentMethod"
                    value="UPI"
                    checked={formData.paymentMethod === "UPI"}
                    onChange={handleChange}
                    className="sr-only"
                  />

                  <div className="text-2xl">📱</div>

                  <p className="mt-2 text-sm font-bold text-zinc-900">
                    UPI
                  </p>

                  <p className="mt-1 text-xs text-zinc-500">
                    Google Pay / PhonePe
                  </p>
                </label>
              </div>

              {errors.paymentMethod && (
                <p className="mt-3 text-xs font-medium text-red-500">
                  {errors.paymentMethod}
                </p>
              )}
            </section>
          </div>

          {/* SUMMARY */}
          <aside className="h-fit rounded-2xl border border-zinc-200 bg-white p-6 shadow-sm lg:sticky lg:top-24">
            <h2 className="text-lg font-black text-zinc-900">
              Order Summary
            </h2>

            {/* Items */}
            <div className="mt-5 max-h-64 space-y-4 overflow-y-auto">
              {items.map((item) => (
                <div
                  key={item.food.id}
                  className="flex gap-3"
                >
                  <img
                    src={item.food.image}
                    alt={item.food.name}
                    className="h-14 w-14 rounded-lg object-cover"
                  />

                  <div className="min-w-0 flex-1">
                    <p className="truncate text-sm font-bold text-zinc-800">
                      {item.food.name}
                    </p>

                    <p className="mt-1 text-xs text-zinc-500">
                      Qty: {item.quantity}
                    </p>
                  </div>

                  <p className="text-sm font-bold text-zinc-900">
                    ₹{(item.food.price * item.quantity).toFixed(2)}
                  </p>
                </div>
              ))}
            </div>

            {/* Pricing */}
            <div className="mt-6 space-y-4 border-t border-zinc-100 pt-5 text-sm">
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

              {appliedCoupon && (
                <div className="flex justify-between text-emerald-600">
                  <span className="font-semibold">
                    Coupon ({appliedCoupon})
                  </span>

                  <span className="font-semibold">
                    -₹{discount.toFixed(2)}
                  </span>
                </div>
              )}
            </div>

            {/* Total */}
            <div className="mt-5 border-t border-zinc-100 pt-5">
              <div className="flex items-center justify-between">
                <span className="font-bold text-zinc-900">
                  Total
                </span>

                <span className="text-2xl font-black text-orange-500">
                  ₹{finalTotal.toFixed(2)}
                </span>
              </div>
            </div>

            {/* Place Order */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-6 flex w-full items-center justify-center rounded-xl bg-orange-500 px-5 py-4 text-sm font-bold text-white transition hover:bg-orange-600 disabled:cursor-not-allowed disabled:bg-zinc-300"
            >
              {isSubmitting
                ? "Placing Order..."
                : "Place Order"}
            </button>

            <p className="mt-3 text-center text-xs text-zinc-400">
              Your payment information is secure.
            </p>
          </aside>
        </form>
      </main>
    </div>
  );
};

export default Checkout;