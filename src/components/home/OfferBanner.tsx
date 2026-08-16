// import {
//   ArrowRight,
//   Gift,
//   Sparkles,
// } from "lucide-react";
// import { useNavigate } from "react-router-dom";

// import { Button } from "@/components/ui/button";

// const OfferBanner = () => {
//   const navigate = useNavigate();

//   return (
//     <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
//       <div className="relative overflow-hidden rounded-3xl bg-orange-500 px-6 py-10 shadow-xl sm:px-10 lg:px-14">
//         <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10" />
//         <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-white/5" />

//         <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
//           <div className="flex items-start gap-4">
//             <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white sm:flex">
//               <Gift size={28} />
//             </div>

//             <div>
//               <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-orange-100">
//                 <Sparkles size={15} />
//                 LIMITED TIME OFFER
//               </div>

//               <h2 className="text-2xl font-black text-white sm:text-3xl">
//                 Get 30% OFF your first order
//               </h2>

//               <p className="mt-2 max-w-xl text-sm leading-6 text-orange-100">
//                 Discover something delicious today and save on your
//                 first Foodie order.
//               </p>
//             </div>
//           </div>

//           <Button
//             onClick={() => navigate("/restaurants")}
//             className="h-12 shrink-0 rounded-xl bg-white px-6 font-bold text-orange-500 shadow-lg hover:bg-orange-50"
//           >
//             Order Now
//             <ArrowRight size={18} />
//           </Button>
//         </div>
//       </div>
//     </section>
//   );
// };

// export default OfferBanner;


import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import FoodCard from "@/components/food/FoodCard";
import { useFoods } from "@/hooks/useFoods";

const PopularFoods = () => {
  const navigate = useNavigate();

  // Get foods from API
  const {
    data: foods = [],
    isLoading,
    isError,
  } = useFoods();

  // Filter popular foods
  const popularFoods = foods.filter(
    (food) => food.isPopular,
  );

  // Loading state
  if (isLoading) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="mb-7">
          <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
            Fan favorites
          </p>

          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Popular dishes
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            Loading popular dishes...
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-80 animate-pulse rounded-2xl bg-zinc-200"
            />
          ))}
        </div>
      </section>
    );
  }

  // Error state
  if (isError) {
    return (
      <section className="mx-auto max-w-7xl px-4 py-14 text-center sm:px-6 lg:px-8">
        <p className="text-sm font-semibold text-red-500">
          Unable to load popular dishes.
        </p>

        <button
          type="button"
          onClick={() => window.location.reload()}
          className="mt-4 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white hover:bg-orange-600"
        >
          Try Again
        </button>
      </section>
    );
  }

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      
      {/* Header */}
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
            Fan favorites
          </p>

          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            Popular dishes
          </h2>

          <p className="mt-2 text-sm text-zinc-500">
            The dishes everyone is talking about.
          </p>
        </div>

        <button
          type="button"
          onClick={() => navigate("/restaurants")}
          className="hidden items-center gap-1 text-sm font-semibold text-orange-500 transition hover:text-orange-600 sm:flex"
        >
          Explore more
          <ArrowRight size={16} />
        </button>
      </div>

      {/* Popular Foods */}
      {popularFoods.length > 0 ? (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {popularFoods.slice(0, 8).map((food) => (
            <FoodCard
              key={food.id}
              food={food}
            />
          ))}
        </div>
      ) : (
        <div className="rounded-2xl border border-dashed border-zinc-300 bg-white py-16 text-center">
          <div className="text-5xl">🍽️</div>

          <h3 className="mt-4 font-bold text-zinc-900">
            No popular dishes found
          </h3>

          <p className="mt-2 text-sm text-zinc-500">
            Popular dishes are currently unavailable.
          </p>
        </div>
      )}

      {/* Mobile Explore Button */}
      <button
        type="button"
        onClick={() => navigate("/restaurants")}
        className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-5 py-3 text-sm font-semibold text-orange-500 transition hover:bg-orange-100 sm:hidden"
      >
        Explore more
        <ArrowRight size={16} />
      </button>
    </section>
  );
};

export default PopularFoods;