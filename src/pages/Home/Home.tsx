// import { ArrowRight } from "lucide-react";
// import { Link } from "react-router-dom";

// import CategorySection from "@/components/home/CategorySection";
// import HeroSection from "@/components/home/HeroSection";
// import OfferBanner from "@/components/home/OfferBanner";

// import FoodCard from "@/components/food/FoodCard";
// import RestaurantCard from "@/components/restaurant/RestaurantCard";

// import { useFoods } from "@/hooks/useFoods";
// import { useRestaurants } from "@/hooks/useRestaurants";

// const Home = () => {
//   // ================= RESTAURANTS API =================

//   const {
//     data: restaurants = [],
//     isLoading: restaurantsLoading,
//     isError: restaurantsError,
//   } = useRestaurants();

//   // ================= FOODS API =================

//   const {
//     data: foods = [],
//     isLoading: foodsLoading,
//     isError: foodsError,
//   } = useFoods();

//   // ================= LOADING =================

//   if (restaurantsLoading || foodsLoading) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50">
//         <div className="text-center">
//           <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />

//           <p className="mt-4 text-sm text-zinc-500">
//             Loading Foodie...
//           </p>
//         </div>
//       </div>
//     );
//   }

//   // ================= ERROR =================

//   if (restaurantsError || foodsError) {
//     return (
//       <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50 px-4">
//         <div className="max-w-md text-center">
//           <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50">
//             <span className="text-2xl">!</span>
//           </div>

//           <h1 className="mt-5 text-2xl font-bold text-zinc-900">
//             Something went wrong
//           </h1>

//           <p className="mt-2 text-sm leading-6 text-zinc-500">
//             We couldn't load the restaurants or food items.
//             Please check your API server and try again.
//           </p>

//           <button
//             type="button"
//             onClick={() =>
//               window.location.reload()
//             }
//             className="mt-6 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
//           >
//             Try Again
//           </button>
//         </div>
//       </div>
//     );
//   }

//   // ================= POPULAR FOODS =================

//   const popularFoods = foods
//     .filter((food) => food.isPopular)
//     .slice(0, 8);

//   // ================= HOME =================

//   return (
//     <div className="bg-white">

//       {/* =================================================
//           HERO
//       ================================================= */}

//       <HeroSection />

//       {/* =================================================
//           OFFERS & COUPONS
//       ================================================= */}

//       <OfferBanner />

//       {/* =================================================
//           BROWSE BY CATEGORY
//       ================================================= */}

//       <CategorySection />

//       {/* =================================================
//           FEATURED RESTAURANTS
//       ================================================= */}

//       <section className="bg-zinc-50 py-14">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

//           {/* Header */}
//           <div className="flex items-end justify-between">
//             <div>
//               <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
//                 Top picks
//               </p>

//               <h2 className="mt-1 text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl">
//                 Featured restaurants
//               </h2>

//               <p className="mt-2 text-sm text-zinc-500 sm:text-base">
//                 Popular restaurants loved by foodies.
//               </p>
//             </div>

//             <Link
//               to="/restaurants"
//               className="hidden items-center gap-1 text-sm font-semibold text-orange-500 transition hover:text-orange-600 sm:flex"
//             >
//               View all
//               <ArrowRight size={16} />
//             </Link>
//           </div>

//           {/* Restaurants */}
//           {restaurants.length > 0 ? (
//             <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//               {restaurants
//                 .slice(0, 6)
//                 .map((restaurant) => (
//                   <RestaurantCard
//                     key={restaurant.id}
//                     restaurant={restaurant}
//                   />
//                 ))}
//             </div>
//           ) : (
//             <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white py-16 text-center">
//               <h3 className="font-bold text-zinc-900">
//                 No restaurants available
//               </h3>

//               <p className="mt-2 text-sm text-zinc-500">
//                 Please check back later.
//               </p>
//             </div>
//           )}

//           {/* Mobile button */}
//           <Link
//             to="/restaurants"
//             className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-5 py-3 text-sm font-semibold text-orange-500 transition hover:bg-orange-50 sm:hidden"
//           >
//             View all restaurants
//             <ArrowRight size={16} />
//           </Link>
//         </div>
//       </section>

//       {/* =================================================
//           POPULAR FOOD
//       ================================================= */}

//       <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">

//         {/* Header */}
//         <div className="flex items-end justify-between">
//           <div>
//             <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
//               Fan favorites
//             </p>

//             <h2 className="mt-1 text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl">
//               Popular food items
//             </h2>

//             <p className="mt-2 text-sm text-zinc-500 sm:text-base">
//               Customer favorites you should try.
//             </p>
//           </div>
//         </div>

//         {/* Food Cards */}
//         {popularFoods.length > 0 ? (
//           <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//             {popularFoods.map((food) => (
//               <FoodCard
//                 key={food.id}
//                 food={food}
//               />
//             ))}
//           </div>
//         ) : (
//           <div className="mt-8 rounded-2xl border border-dashed border-zinc-300 bg-white py-16 text-center">
//             <h3 className="font-bold text-zinc-900">
//               No popular food items found
//             </h3>

//             <p className="mt-2 text-sm text-zinc-500">
//               Popular dishes are currently unavailable.
//             </p>
//           </div>
//         )}
//       </section>

//       {/* =================================================
//           FINAL CTA
//       ================================================= */}

//       <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
//         <div className="relative overflow-hidden rounded-3xl bg-zinc-900 px-6 py-12 sm:px-10 lg:px-14">

//           {/* Decorative shapes */}
//           <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-500/20" />

//           <div className="pointer-events-none absolute -bottom-32 right-20 h-72 w-72 rounded-full bg-orange-500/10" />

//           {/* Content */}
//           <div className="relative z-10 max-w-xl">

//             <span className="rounded-full bg-orange-500 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white">
//               Limited Offer
//             </span>

//             <h2 className="mt-5 text-3xl font-black text-white sm:text-4xl">
//               Hungry? Let's get you something delicious.
//             </h2>

//             <p className="mt-4 text-sm leading-6 text-zinc-400 sm:text-base">
//               Explore amazing restaurants, discover new dishes
//               and order your favorite food today.
//             </p>

//             <Link
//               to="/restaurants"
//               className="mt-7 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
//             >
//               Explore restaurants
//               <ArrowRight size={17} />
//             </Link>
//           </div>
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;



import {
  ArrowRight,
  Clock3,
  MapPin,
  Sparkles,
  Star,
  Utensils,
} from "lucide-react";
import { Link } from "react-router-dom";

import CategorySection from "@/components/home/CategorySection";
import HeroSection from "@/components/home/HeroSection";
import OfferBanner from "@/components/home/OfferBanner";

import FoodCard from "@/components/food/FoodCard";
import RestaurantCard from "@/components/restaurant/RestaurantCard";

import { useFoods } from "@/hooks/useFoods";
import { useRestaurants } from "@/hooks/useRestaurants";

const Home = () => {
  // ================= RESTAURANTS API =================

  const {
    data: restaurants = [],
    isLoading: restaurantsLoading,
    isError: restaurantsError,
  } = useRestaurants();

  // ================= FOODS API =================

  const {
    data: foods = [],
    isLoading: foodsLoading,
    isError: foodsError,
  } = useFoods();

  // ================= LOADING =================

  if (restaurantsLoading || foodsLoading) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-zinc-50">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-orange-100 border-t-orange-500" />

          <p className="mt-5 text-sm font-semibold text-zinc-600">
            Preparing something delicious...
          </p>

          <p className="mt-1 text-xs text-zinc-400">
            Loading Foodie
          </p>
        </div>
      </div>
    );
  }

  // ================= ERROR =================

  if (restaurantsError || foodsError) {
    return (
      <div className="flex min-h-[75vh] items-center justify-center bg-zinc-50 px-4">
        <div className="w-full max-w-md rounded-3xl border border-zinc-200 bg-white p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50">
            <Sparkles
              size={28}
              className="text-orange-500"
            />
          </div>

          <h1 className="mt-5 text-2xl font-black text-zinc-900">
            Something went wrong
          </h1>

          <p className="mt-3 text-sm leading-6 text-zinc-500">
            We couldn't load the restaurants or food items.
            Please check your API server and try again.
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
          >
            Try Again
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    );
  }

  // ================= POPULAR FOODS =================

  const popularFoods = foods
    .filter((food) => food.isPopular)
    .slice(0, 8);

  // ================= HOME =================

  return (
    <div className="min-h-screen bg-white">

      {/* =================================================
          HERO
      ================================================= */}

      <HeroSection />

      {/* =================================================
          QUICK BENEFITS
      ================================================= */}

      <section className="border-b border-zinc-100 bg-white">
        <div className="mx-auto grid max-w-7xl grid-cols-2 divide-x divide-zinc-100 px-4 py-5 sm:grid-cols-4 sm:px-6 lg:px-8">
          
          <div className="flex items-center justify-center gap-3 px-3 py-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <Clock3 size={19} />
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-bold text-zinc-900">
                Fast Delivery
              </p>

              <p className="text-xs text-zinc-500">
                25-30 minutes
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 px-3 py-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <Utensils size={19} />
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-bold text-zinc-900">
                Best Restaurants
              </p>

              <p className="text-xs text-zinc-500">
                Curated for you
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 px-3 py-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <Star size={19} />
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-bold text-zinc-900">
                Top Rated
              </p>

              <p className="text-xs text-zinc-500">
                Loved by foodies
              </p>
            </div>
          </div>

          <div className="flex items-center justify-center gap-3 px-3 py-2">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
              <MapPin size={19} />
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-bold text-zinc-900">
                Near You
              </p>

              <p className="text-xs text-zinc-500">
                Fresh & local
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* =================================================
          OFFERS & COUPONS
      ================================================= */}

      <section className="bg-zinc-50 py-10 sm:py-14">
        <OfferBanner />
      </section>

      {/* =================================================
          BROWSE BY CATEGORY
      ================================================= */}

      <section className="bg-white py-10 sm:py-14">
        <CategorySection />
      </section>

      {/* =================================================
          FEATURED RESTAURANTS
      ================================================= */}

      <section className="bg-zinc-50 py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Header */}

          <div className="flex items-end justify-between gap-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-8 rounded-full bg-orange-500" />

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-500">
                  Top picks
                </p>
              </div>

              <h2 className="mt-2 text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl">
                Featured restaurants
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500 sm:text-base">
                Discover popular restaurants and find your next
                favorite place to eat.
              </p>
            </div>

            <Link
              to="/restaurants"
              className="hidden shrink-0 items-center gap-2 rounded-xl border border-orange-200 bg-white px-4 py-2.5 text-sm font-bold text-orange-500 shadow-sm transition hover:border-orange-300 hover:bg-orange-50 sm:flex"
            >
              View all
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Restaurant Cards */}

          {restaurants.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {restaurants
                .slice(0, 6)
                .map((restaurant) => (
                  <RestaurantCard
                    key={restaurant.id}
                    restaurant={restaurant}
                  />
                ))}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-dashed border-zinc-300 bg-white py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
                <Utensils size={24} />
              </div>

              <h3 className="mt-4 font-bold text-zinc-900">
                No restaurants available
              </h3>

              <p className="mt-2 text-sm text-zinc-500">
                Please check back later.
              </p>
            </div>
          )}

          {/* Mobile Button */}

          <Link
            to="/restaurants"
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-white px-5 py-3 text-sm font-bold text-orange-500 shadow-sm transition hover:bg-orange-50 sm:hidden"
          >
            View all restaurants
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* =================================================
          POPULAR FOOD
      ================================================= */}

      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

          {/* Header */}

          <div className="flex items-end justify-between gap-5">
            <div>
              <div className="flex items-center gap-2">
                <span className="h-1.5 w-8 rounded-full bg-orange-500" />

                <p className="text-xs font-bold uppercase tracking-[0.18em] text-orange-500">
                  Fan favorites
                </p>
              </div>

              <h2 className="mt-2 text-2xl font-black tracking-tight text-zinc-900 sm:text-3xl">
                Popular food items
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-zinc-500 sm:text-base">
                Customer favorites that are worth trying today.
              </p>
            </div>

            <Link
              to="/restaurants"
              className="hidden shrink-0 items-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-4 py-2.5 text-sm font-bold text-orange-500 transition hover:bg-orange-100 sm:flex"
            >
              Explore food
              <ArrowRight size={16} />
            </Link>
          </div>

          {/* Food Cards */}

          {popularFoods.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {popularFoods.map((food) => (
                <FoodCard
                  key={food.id}
                  food={food}
                />
              ))}
            </div>
          ) : (
            <div className="mt-8 rounded-3xl border border-dashed border-zinc-300 bg-zinc-50 py-16 text-center">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white text-orange-500 shadow-sm">
                <Utensils size={24} />
              </div>

              <h3 className="mt-4 font-bold text-zinc-900">
                No popular food items found
              </h3>

              <p className="mt-2 text-sm text-zinc-500">
                Popular dishes are currently unavailable.
              </p>
            </div>
          )}

          {/* Mobile Button */}

          <Link
            to="/restaurants"
            className="mt-7 flex w-full items-center justify-center gap-2 rounded-xl border border-orange-200 bg-orange-50 px-5 py-3 text-sm font-bold text-orange-500 transition hover:bg-orange-100 sm:hidden"
          >
            Explore food
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>

      {/* =================================================
          FINAL CTA
      ================================================= */}

      <section className="bg-zinc-50 px-4 pb-14 pt-2 sm:px-6 sm:pb-20 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-[2rem] bg-zinc-950 px-6 py-12 shadow-xl sm:px-10 sm:py-14 lg:px-14">

          {/* Background decorations */}

          <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />

          <div className="pointer-events-none absolute -bottom-32 left-1/3 h-80 w-80 rounded-full bg-orange-500/10 blur-3xl" />

          <div className="pointer-events-none absolute right-10 top-10 hidden h-24 w-24 rounded-full border border-orange-500/20 sm:block" />

          {/* Content */}

          <div className="relative z-10 max-w-2xl">

            <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-orange-400">
              <Sparkles size={14} />
              Your next meal is waiting
            </div>

            <h2 className="mt-5 text-3xl font-black leading-tight text-white sm:text-4xl lg:text-5xl">
              Hungry?
              <span className="block text-orange-500">
                Let's get you something delicious.
              </span>
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-7 text-zinc-400 sm:text-base">
              Explore amazing restaurants, discover new dishes
              and order your favorite food from Foodie.
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <Link
                to="/restaurants"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 py-3.5 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600"
              >
                Explore restaurants
                <ArrowRight size={17} />
              </Link>

              <Link
                to="/restaurants"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-6 py-3.5 text-sm font-bold text-white transition hover:bg-white/10"
              >
                Browse food
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;