// import {
//   ArrowRight,
//   Check,
//   Copy,
//   Gift,
//   Percent,
//   Sparkles,
//   Tag,
// } from "lucide-react";
// import { useEffect, useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";

// import { Button } from "@/components/ui/button";
// import {
//   coupons,
//   type CouponDefinition,
// } from "@/utils/coupon";

// const OfferBanner = () => {
//   const navigate = useNavigate();

//   const sliderRef = useRef<HTMLDivElement>(null);

//   const [copiedCode, setCopiedCode] = useState<string | null>(
//     null,
//   );

//   const couponEntries = Object.entries(coupons);

//   const scrollToOffer = (index: number) => {
//     const slider = sliderRef.current;

//     if (!slider) return;

//     const cards =
//       slider.querySelectorAll<HTMLElement>("[data-offer-card]");

//     const card = cards[index];

//     if (!card) return;

//     slider.scrollTo({
//       left: card.offsetLeft - slider.offsetLeft,
//       behavior: "smooth",
//     });
//   };

//   /*
//    * Automatic carousel
//    *
//    * Every 4 seconds the next offer is displayed.
//    */
//   useEffect(() => {
//     if (couponEntries.length <= 1) return;

//     let currentIndex = 0;

//     const interval = setInterval(() => {
//       currentIndex =
//         currentIndex + 1 >= couponEntries.length
//           ? 0
//           : currentIndex + 1;

//       scrollToOffer(currentIndex);
//     }, 4000);

//     return () => clearInterval(interval);
//   }, [couponEntries.length]);

//   const handleCopy = async (code: string) => {
//     try {
//       await navigator.clipboard.writeText(code);

//       setCopiedCode(code);

//       setTimeout(() => {
//         setCopiedCode(null);
//       }, 2000);
//     } catch {
//       setCopiedCode(null);
//     }
//   };

//   const getDiscountText = (
//     coupon: CouponDefinition,
//   ) => {
//     if (coupon.type === "percentage") {
//       return `${coupon.value}% OFF`;
//     }

//     return `₹${coupon.value} OFF`;
//   };

//   const getDescription = (
//     coupon: CouponDefinition,
//   ) => {
//     if (coupon.type === "percentage") {
//       return `Save ${coupon.value}% on your delicious order`;
//     }

//     return `Get ₹${coupon.value} instant discount on your order`;
//   };

//   return (
//     <section className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
//       {/* Section Heading */}
//       <div className="mb-6">
//         <div className="flex items-center gap-2">
//           <Sparkles
//             size={17}
//             className="text-orange-500"
//           />

//           <p className="text-sm font-bold uppercase tracking-wider text-orange-500">
//             Exclusive offers
//           </p>
//         </div>

//         <h2 className="mt-1 text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl">
//           Deals you don't want to miss
//         </h2>

//         <p className="mt-2 text-sm text-zinc-500">
//           Enjoy exclusive discounts on your favorite food.
//         </p>
//       </div>

//       {/* AUTO CAROUSEL */}
//       <div
//         ref={sliderRef}
//         className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth"
//         style={{
//           scrollbarWidth: "none",
//           msOverflowStyle: "none",
//         }}
//       >
//         {couponEntries.map(([code, coupon], index) => (
//           <div
//             key={code}
//             data-offer-card
//             className="group relative min-w-full snap-center overflow-hidden rounded-3xl bg-zinc-950 shadow-xl"
//           >
//             {/* Decorative Background */}
//             <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />

//             <div className="absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

//             <div className="absolute right-10 top-10 h-24 w-24 rounded-full border border-orange-500/10" />

//             <div className="absolute bottom-10 right-40 h-12 w-12 rounded-full bg-orange-500/10" />

//             {/* Banner Content */}
//             <div className="relative grid min-h-[350px] items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1fr_280px] lg:px-14">
//               {/* LEFT */}
//               <div>
//                 {/* Label */}
//                 <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-300">
//                   <Sparkles size={14} />

//                   Limited Time Offer
//                 </div>

//                 {/* Discount */}
//                 <div className="mt-6 flex items-center gap-4">
//                   <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-500 text-white shadow-lg shadow-orange-500/20">
//                     {coupon.type === "percentage" ? (
//                       <Percent size={27} />
//                     ) : (
//                       <Gift size={27} />
//                     )}
//                   </div>

//                   <div>
//                     <p className="text-sm text-zinc-400">
//                       Special discount
//                     </p>

//                     <h3 className="text-4xl font-black tracking-tight text-white sm:text-5xl">
//                       {getDiscountText(coupon)}
//                     </h3>
//                   </div>
//                 </div>

//                 {/* Description */}
//                 <p className="mt-4 max-w-xl text-sm leading-6 text-zinc-400 sm:text-base">
//                   {getDescription(coupon)}. Grab this offer
//                   before it expires.
//                 </p>

//                 {/* Coupon + Order */}
//                 <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
//                   {/* Coupon */}
//                   <button
//                     type="button"
//                     onClick={() => handleCopy(code)}
//                     className="flex h-12 items-center justify-between gap-5 rounded-xl border border-dashed border-orange-400/50 bg-white/5 px-4 transition hover:border-orange-400 hover:bg-white/10"
//                   >
//                     <span className="flex items-center gap-2">
//                       <Tag
//                         size={16}
//                         className="text-orange-400"
//                       />

//                       <span className="font-mono text-sm font-bold tracking-widest text-white">
//                         {code}
//                       </span>
//                     </span>

//                     <span className="flex items-center gap-1 text-xs font-semibold text-orange-400">
//                       {copiedCode === code ? (
//                         <>
//                           <Check size={14} />
//                           Copied
//                         </>
//                       ) : (
//                         <>
//                           <Copy size={14} />
//                           Copy
//                         </>
//                       )}
//                     </span>
//                   </button>

//                   {/* Order */}
//                   <Button
//                     type="button"
//                     onClick={() =>
//                       navigate("/restaurants")
//                     }
//                     className="h-12 rounded-xl bg-orange-500 px-6 font-bold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600"
//                   >
//                     Order Now
//                     <ArrowRight size={17} />
//                   </Button>
//                 </div>
//               </div>

//               {/* RIGHT VISUAL */}
//               <div className="hidden lg:flex lg:justify-center">
//                 <div className="relative flex h-56 w-56 items-center justify-center rounded-full border-8 border-orange-500/10 bg-orange-500/5">
//                   <div className="flex h-40 w-40 flex-col items-center justify-center rounded-full border border-orange-400/20 bg-orange-500/10 text-center">
//                     <span className="text-xs font-semibold uppercase tracking-widest text-orange-300">
//                       Use Code
//                     </span>

//                     <span className="mt-2 font-mono text-xl font-black text-white">
//                       {code}
//                     </span>

//                     <span className="mt-2 text-xs text-zinc-400">
//                       At checkout
//                     </span>
//                   </div>

//                   <div className="absolute -inset-4 rounded-full border border-orange-500/10" />
//                 </div>
//               </div>
//             </div>

//             {/* Slide Number */}
//             <div className="absolute bottom-4 right-5 rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-zinc-400">
//               {index + 1} / {couponEntries.length}
//             </div>
//           </div>
//         ))}
//       </div>

//       {/* Carousel Indicators */}
//       <div className="mt-5 flex justify-center gap-2">
//         {couponEntries.map(([code], index) => (
//           <button
//             key={code}
//             type="button"
//             onClick={() => scrollToOffer(index)}
//             aria-label={`Go to offer ${index + 1}`}
//             className="h-2 w-2 rounded-full bg-zinc-300 transition hover:bg-orange-400"
//           />
//         ))}
//       </div>

//       {/* Auto Slide Information */}
//       <div className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-400">
//         <Sparkles
//           size={13}
//           className="text-orange-400"
//         />

//         <span>
//           Offers automatically change every 4 seconds
//         </span>
//       </div>
//     </section>
//   );
// };

// export default OfferBanner;










import {
  ArrowRight,
  Check,
  Copy,
  Gift,
  Percent,
  Sparkles,
  Tag,
} from "lucide-react";
import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import {
  coupons,
  type CouponDefinition,
} from "@/utils/coupon";

const OfferBanner = () => {
  const navigate = useNavigate();

  const couponEntries = Object.entries(coupons);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [copiedCode, setCopiedCode] = useState<string | null>(null);

  // Automatically move to the next offer
  useEffect(() => {
    if (couponEntries.length <= 1) {
      return;
    }

    const interval = setInterval(() => {
      setCurrentIndex((current) =>
        current === couponEntries.length - 1 ? 0 : current + 1,
      );
    }, 4000);

    return () => clearInterval(interval);
  }, [couponEntries.length]);

  const handleCopy = async (code: string) => {
    try {
      await navigator.clipboard.writeText(code);

      setCopiedCode(code);

      setTimeout(() => {
        setCopiedCode(null);
      }, 2000);
    } catch {
      setCopiedCode(null);
    }
  };

  const getDiscountText = (coupon: CouponDefinition) => {
    if (coupon.type === "percentage") {
      return `${coupon.value}% OFF`;
    }

    return `₹${coupon.value} OFF`;
  };

  const getCouponDescription = (coupon: CouponDefinition) => {
    if (coupon.type === "percentage") {
      return `Save ${coupon.value}% on your order`;
    }

    return `Get ₹${coupon.value} instant discount`;
  };

  const [code, coupon] = couponEntries[currentIndex];

  return (
    <section className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      {/* Section Header */}
      <div className="mb-6 text-center">
        <div className="inline-flex items-center gap-2 rounded-full bg-orange-50 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-500">
          <Sparkles size={14} />
          Exclusive Offers
        </div>

        <h2 className="mt-3 text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl">
          Save more on your order
        </h2>

        <p className="mt-2 text-sm text-zinc-500">
          Grab an offer and enjoy more delicious food for less.
        </p>
      </div>

      {/* Carousel */}
      <div className="relative overflow-hidden rounded-[2rem] bg-zinc-950 shadow-xl">
        {/* Decorative Background */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-72 w-72 rounded-full bg-orange-500/20 blur-3xl" />

        <div className="pointer-events-none absolute -bottom-32 left-20 h-72 w-72 rounded-full bg-orange-500/10 blur-3xl" />

        <div className="relative min-h-[330px]">
          {/* Offer */}
          <div
            key={code}
            className="animate-in fade-in slide-in-from-right-5 duration-500"
          >
            <div className="grid min-h-[330px] items-center gap-8 px-6 py-10 sm:px-10 lg:grid-cols-[1fr_300px] lg:px-14">
              
              {/* Left Content */}
              <div>
                {/* Offer Label */}
                <div className="inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-500/10 px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-orange-300">
                  <Gift size={14} />
                  Limited Time Offer
                </div>

                {/* Discount */}
                <h3 className="mt-5 text-4xl font-black tracking-tight text-white sm:text-5xl">
                  {getDiscountText(coupon)}
                </h3>

                <p className="mt-3 text-base font-semibold text-zinc-200 sm:text-lg">
                  {getCouponDescription(coupon)}
                </p>

                <p className="mt-2 max-w-lg text-sm leading-6 text-zinc-400">
                  Use the coupon code during checkout and enjoy
                  your favorite meals at a special price.
                </p>

                {/* Coupon + Buttons */}
                <div className="mt-6 flex flex-col gap-3 sm:flex-row">
                  {/* Coupon Code */}
                  <div className="flex items-center justify-between gap-4 rounded-xl border border-dashed border-orange-400/40 bg-white/10 px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Tag
                        size={16}
                        className="text-orange-400"
                      />

                      <span className="font-mono text-sm font-bold tracking-wider text-white">
                        {code}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => handleCopy(code)}
                      className="flex items-center gap-1.5 rounded-lg px-2 py-1 text-xs font-bold text-orange-300 transition hover:bg-white/10 hover:text-orange-200"
                    >
                      {copiedCode === code ? (
                        <>
                          <Check size={14} />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy size={14} />
                          Copy
                        </>
                      )}
                    </button>
                  </div>

                  {/* Order Button */}
                  <Button
                    type="button"
                    onClick={() => navigate("/restaurants")}
                    className="h-auto rounded-xl bg-orange-500 px-5 py-3 font-bold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600"
                  >
                    Order Now
                    <ArrowRight size={17} />
                  </Button>
                </div>
              </div>

              {/* Right Discount Visual */}
              <div className="hidden lg:flex lg:justify-center">
                <div className="relative flex h-52 w-52 items-center justify-center rounded-full border-8 border-white/10 bg-orange-500 shadow-2xl shadow-orange-500/20">
                  
                  <div className="absolute inset-3 rounded-full border border-dashed border-white/30" />

                  <div className="relative text-center">
                    {coupon.type === "percentage" ? (
                      <Percent
                        size={30}
                        className="mx-auto text-white"
                      />
                    ) : (
                      <Gift
                        size={30}
                        className="mx-auto text-white"
                      />
                    )}

                    <p className="mt-2 text-4xl font-black text-white">
                      {coupon.type === "percentage"
                        ? `${coupon.value}%`
                        : `₹${coupon.value}`}
                    </p>

                    <p className="text-xs font-bold uppercase tracking-widest text-orange-100">
                      Discount
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Previous Button */}
          {couponEntries.length > 1 && (
            <button
              type="button"
              aria-label="Previous offer"
              onClick={() =>
                setCurrentIndex((current) =>
                  current === 0
                    ? couponEntries.length - 1
                    : current - 1,
                )
              }
              className="absolute left-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 sm:flex"
            >
              <ArrowRight
                size={16}
                className="rotate-180"
              />
            </button>
          )}

          {/* Next Button */}
          {couponEntries.length > 1 && (
            <button
              type="button"
              aria-label="Next offer"
              onClick={() =>
                setCurrentIndex((current) =>
                  current === couponEntries.length - 1
                    ? 0
                    : current + 1,
                )
              }
              className="absolute right-3 top-1/2 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full bg-white/10 text-white backdrop-blur-sm transition hover:bg-white/20 sm:flex"
            >
              <ArrowRight size={16} />
            </button>
          )}
        </div>

        {/* Carousel Indicators */}
        {couponEntries.length > 1 && (
          <div className="absolute bottom-4 left-1/2 flex -translate-x-1/2 items-center gap-2">
            {couponEntries.map(([couponCode], index) => (
              <button
                key={couponCode}
                type="button"
                aria-label={`Go to offer ${index + 1}`}
                onClick={() => setCurrentIndex(index)}
                className={`h-2 rounded-full transition-all duration-300 ${
                  currentIndex === index
                    ? "w-7 bg-orange-500"
                    : "w-2 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        )}
      </div>

      {/* Bottom Information */}
      <div className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-zinc-400">
        <Sparkles
          size={13}
          className="text-orange-400"
        />

        <span>
          Offers automatically change every 4 seconds
        </span>
      </div>
    </section>
  );
};

export default OfferBanner;