// import { ArrowRight, Search, Star } from "lucide-react";
// import { Link } from "react-router-dom";

// import RestaurantCard from "@/components/restaurant/RestaurantCard";
// import FoodCard from "@/components/food/FoodCard";
// import { restaurants } from "@/data/restaurants";
// import { useFoods } from "@/hooks/useFoods";

// const categories = [
//   {
//     name: "Biryani",
//     emoji: "🍛",
//   },
//   {
//     name: "Pizza",
//     emoji: "🍕",
//   },
//   {
//     name: "Burgers",
//     emoji: "🍔",
//   },
//   {
//     name: "Chinese",
//     emoji: "🥡",
//   },
//   {
//     name: "Desserts",
//     emoji: "🍰",
//   },
//   {
//     name: "Drinks",
//     emoji: "🥤",
//   },
// ];

// const Home = () => {
//   const {
//     data: foods = [],
//     isLoading: foodsLoading,
//     isError: foodsError,
//   } = useFoods();

//   return (
//     <div>
//       {/* ================= HERO ================= */}
//       <section className="relative overflow-hidden bg-orange-50">
//         <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8">
          
//           {/* Hero Content */}
//           <div>
//             <span className="inline-flex rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600">
//               🍴 Delicious food is waiting
//             </span>

//             <h1 className="mt-5 max-w-xl text-4xl font-black leading-tight tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
//               Discover the best food{" "}
//               <span className="text-orange-500">
//                 near you
//               </span>
//             </h1>

//             <p className="mt-5 max-w-lg text-base leading-7 text-zinc-500 sm:text-lg">
//               Explore restaurants, discover delicious meals,
//               and order your favorite food from the comfort of
//               your home.
//             </p>

//             {/* Search */}
//             <div className="mt-8 flex max-w-xl items-center rounded-2xl border border-zinc-200 bg-white p-2 shadow-lg">
//               <Search
//                 size={21}
//                 className="ml-3 shrink-0 text-zinc-400"
//               />

//               <input
//                 type="text"
//                 placeholder="Search restaurants or food..."
//                 className="min-w-0 flex-1 border-none bg-transparent px-3 py-3 text-sm outline-none placeholder:text-zinc-400"
//               />

//               <button
//                 type="button"
//                 className="rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
//               >
//                 Search
//               </button>
//             </div>

//             {/* Quick stats */}
//             <div className="mt-8 flex flex-wrap gap-6">
//               <div>
//                 <p className="text-2xl font-bold text-zinc-900">
//                   500+
//                 </p>

//                 <p className="text-sm text-zinc-500">
//                   Restaurants
//                 </p>
//               </div>

//               <div>
//                 <p className="text-2xl font-bold text-zinc-900">
//                   10K+
//                 </p>

//                 <p className="text-sm text-zinc-500">
//                   Food Items
//                 </p>
//               </div>

//               <div>
//                 <p className="text-2xl font-bold text-zinc-900">
//                   4.8
//                 </p>

//                 <p className="text-sm text-zinc-500">
//                   Average Rating
//                 </p>
//               </div>
//             </div>
//           </div>

//           {/* Hero Image */}
//           <div className="relative">
//             <div className="overflow-hidden rounded-[2rem] shadow-2xl">
//               <img
//                 src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
//                 alt="Delicious food"
//                 className="h-[420px] w-full object-cover sm:h-[500px]"
//               />
//             </div>

//             {/* Floating rating */}
//             <div className="absolute bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:left-[-20px]">
//               <div className="flex h-11 w-11 items-center justify-center rounded-full bg-yellow-100">
//                 <Star
//                   size={21}
//                   className="fill-yellow-500 text-yellow-500"
//                 />
//               </div>

//               <div>
//                 <p className="text-sm font-bold text-zinc-900">
//                   4.8/5 Rating
//                 </p>

//                 <p className="text-xs text-zinc-500">
//                   Loved by foodies
//                 </p>
//               </div>
//             </div>
//           </div>
//         </div>
//       </section>

//       {/* ================= CATEGORIES ================= */}
//       <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
//         <div className="flex items-end justify-between">
//           <div>
//             <p className="text-sm font-semibold text-orange-500">
//               Explore
//             </p>

//             <h2 className="mt-1 text-2xl font-bold text-zinc-900 sm:text-3xl">
//               Browse by category
//             </h2>
//           </div>

//           <Link
//             to="/restaurants"
//             className="hidden items-center gap-1 text-sm font-semibold text-orange-500 sm:flex"
//           >
//             View all
//             <ArrowRight size={16} />
//           </Link>
//         </div>

//         <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
//           {categories.map((category) => (
//             <Link
//               key={category.name}
//               to={`/restaurants?category=${category.name}`}
//               className="group rounded-2xl border border-zinc-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-md"
//             >
//               <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-3xl transition group-hover:scale-110">
//                 {category.emoji}
//               </div>

//               <p className="mt-3 text-sm font-semibold text-zinc-800">
//                 {category.name}
//               </p>
//             </Link>
//           ))}
//         </div>
//       </section>

//       {/* ================= RESTAURANTS ================= */}
//       <section className="bg-zinc-50 py-14">
//         <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
//           <div className="flex items-end justify-between">
//             <div>
//               <p className="text-sm font-semibold text-orange-500">
//                 Top picks
//               </p>

//               <h2 className="mt-1 text-2xl font-bold text-zinc-900 sm:text-3xl">
//                 Featured restaurants
//               </h2>

//               <p className="mt-2 text-sm text-zinc-500">
//                 Popular restaurants loved by foodies.
//               </p>
//             </div>

//             <Link
//               to="/restaurants"
//               className="hidden items-center gap-1 text-sm font-semibold text-orange-500 sm:flex"
//             >
//               View all
//               <ArrowRight size={16} />
//             </Link>
//           </div>

//           <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
//             {restaurants.slice(0, 6).map((restaurant) => (
//               <RestaurantCard
//                 key={restaurant.id}
//                 restaurant={restaurant}
//               />
//             ))}
//           </div>
//         </div>
//       </section>

//       {/* ================= POPULAR FOOD ================= */}
//       <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
//         <div className="flex items-end justify-between">
//           <div>
//             <p className="text-sm font-semibold text-orange-500">
//               Hungry?
//             </p>

//             <h2 className="mt-1 text-2xl font-bold text-zinc-900 sm:text-3xl">
//               Popular food items
//             </h2>

//             <p className="mt-2 text-sm text-zinc-500">
//               Customer favorites you should try.
//             </p>
//           </div>
//         </div>

//         {/* Food Loading */}
//         {foodsLoading ? (
//           <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//             {Array.from({ length: 8 }).map((_, index) => (
//               <div
//                 key={index}
//                 className="h-80 animate-pulse rounded-2xl bg-zinc-100"
//               />
//             ))}
//           </div>
//         ) : foodsError ? (
//           /* Food Error */
//           <div className="mt-8 rounded-2xl border border-red-200 bg-red-50 p-6 text-center">
//             <p className="font-semibold text-red-600">
//               Failed to load food items.
//             </p>

//             <p className="mt-1 text-sm text-red-500">
//               Please try again later.
//             </p>
//           </div>
//         ) : (
//           /* Food Data */
//           <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
//             {foods
//               .filter((food) => food.isPopular)
//               .slice(0, 8)
//               .map((food) => (
//                 <FoodCard
//                   key={food.id}
//                   food={food}
//                 />
//               ))}
//           </div>
//         )}
//       </section>

//       {/* ================= OFFER ================= */}
//       <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
//         <div className="relative overflow-hidden rounded-3xl bg-zinc-900 px-6 py-12 sm:px-10">
//           <div className="relative z-10 max-w-xl">
//             <span className="rounded-full bg-orange-500 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white">
//               Limited Offer
//             </span>

//             <h2 className="mt-5 text-3xl font-black text-white sm:text-4xl">
//               Get 30% OFF on your first order
//             </h2>

//             <p className="mt-4 text-sm leading-6 text-zinc-400 sm:text-base">
//               Discover amazing restaurants and enjoy your
//               favorite meals with an exclusive discount.
//             </p>

//             <Link
//               to="/restaurants"
//               className="mt-7 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
//             >
//               Explore restaurants
//               <ArrowRight size={17} />
//             </Link>
//           </div>

//           <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-500/20" />
//           <div className="pointer-events-none absolute -bottom-32 right-20 h-72 w-72 rounded-full bg-orange-500/10" />
//         </div>
//       </section>
//     </div>
//   );
// };

// export default Home;



import { ArrowRight, Search, Star } from "lucide-react";
import { Link } from "react-router-dom";

import RestaurantCard from "@/components/restaurant/RestaurantCard";
import FoodCard from "@/components/food/FoodCard";

import { useFoods } from "@/hooks/useFoods";
import { useRestaurants } from "@/hooks/useRestaurants";

const categories = [
  {
    name: "Biryani",
    emoji: "🍛",
  },
  {
    name: "Pizza",
    emoji: "🍕",
  },
  {
    name: "Burgers",
    emoji: "🍔",
  },
  {
    name: "Chinese",
    emoji: "🥡",
  },
  {
    name: "Desserts",
    emoji: "🍰",
  },
  {
    name: "Drinks",
    emoji: "🥤",
  },
];

const Home = () => {
  // ================= API DATA =================

  const {
    data: restaurants = [],
    isLoading: restaurantsLoading,
    isError: restaurantsError,
  } = useRestaurants();

  const {
    data: foods = [],
    isLoading: foodsLoading,
    isError: foodsError,
  } = useFoods();

  // ================= LOADING =================

  if (restaurantsLoading || foodsLoading) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50">
        <div className="text-center">
          <div className="mx-auto h-10 w-10 animate-spin rounded-full border-4 border-orange-200 border-t-orange-500" />

          <p className="mt-4 text-sm text-zinc-500">
            Loading...
          </p>
        </div>
      </div>
    );
  }

  // ================= ERROR =================

  if (restaurantsError || foodsError) {
    return (
      <div className="flex min-h-[70vh] items-center justify-center bg-zinc-50 px-4">
        <div className="text-center">
          <div className="text-5xl">🍽️</div>

          <h1 className="mt-5 text-2xl font-bold text-zinc-900">
            Something went wrong
          </h1>

          <p className="mt-2 text-sm text-zinc-500">
            Unable to load restaurants or food items.
          </p>

          <button
            type="button"
            onClick={() => window.location.reload()}
            className="mt-6 rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* ================= HERO ================= */}

      <section className="relative overflow-hidden bg-orange-50">
        <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8">
          
          {/* Hero Content */}

          <div>
            <span className="inline-flex rounded-full bg-orange-100 px-4 py-2 text-sm font-semibold text-orange-600">
              🍴 Delicious food is waiting
            </span>

            <h1 className="mt-5 max-w-xl text-4xl font-black leading-tight tracking-tight text-zinc-900 sm:text-5xl lg:text-6xl">
              Discover the best food{" "}
              <span className="text-orange-500">
                near you
              </span>
            </h1>

            <p className="mt-5 max-w-lg text-base leading-7 text-zinc-500 sm:text-lg">
              Explore restaurants, discover delicious meals,
              and order your favorite food from the comfort of
              your home.
            </p>

            {/* Search */}

            <div className="mt-8 flex max-w-xl items-center rounded-2xl border border-zinc-200 bg-white p-2 shadow-lg">
              <Search
                size={21}
                className="ml-3 shrink-0 text-zinc-400"
              />

              <input
                type="text"
                placeholder="Search restaurants or food..."
                className="min-w-0 flex-1 border-none bg-transparent px-3 py-3 text-sm outline-none placeholder:text-zinc-400"
              />

              <button
                type="button"
                className="rounded-xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
              >
                Search
              </button>
            </div>

            {/* Quick stats */}

            <div className="mt-8 flex flex-wrap gap-6">
              <div>
                <p className="text-2xl font-bold text-zinc-900">
                  {restaurants.length}+
                </p>

                <p className="text-sm text-zinc-500">
                  Restaurants
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold text-zinc-900">
                  {foods.length}+
                </p>

                <p className="text-sm text-zinc-500">
                  Food Items
                </p>
              </div>

              <div>
                <p className="text-2xl font-bold text-zinc-900">
                  4.8
                </p>

                <p className="text-sm text-zinc-500">
                  Average Rating
                </p>
              </div>
            </div>
          </div>

          {/* Hero Image */}

          <div className="relative">
            <div className="overflow-hidden rounded-[2rem] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1504674900247-0877df9cc836"
                alt="Delicious food"
                className="h-[420px] w-full object-cover sm:h-[500px]"
              />
            </div>

            {/* Floating Rating */}

            <div className="absolute bottom-6 left-4 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-xl sm:left-[-20px]">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-yellow-100">
                <Star
                  size={21}
                  className="fill-yellow-500 text-yellow-500"
                />
              </div>

              <div>
                <p className="text-sm font-bold text-zinc-900">
                  4.8/5 Rating
                </p>

                <p className="text-xs text-zinc-500">
                  Loved by foodies
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= CATEGORIES ================= */}

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold text-orange-500">
              Explore
            </p>

            <h2 className="mt-1 text-2xl font-bold text-zinc-900 sm:text-3xl">
              Browse by category
            </h2>
          </div>

          <Link
            to="/restaurants"
            className="hidden items-center gap-1 text-sm font-semibold text-orange-500 sm:flex"
          >
            View all
            <ArrowRight size={16} />
          </Link>
        </div>

        <div className="mt-7 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
          {categories.map((category) => (
            <Link
              key={category.name}
              to={`/restaurants?category=${category.name}`}
              className="group rounded-2xl border border-zinc-200 bg-white p-5 text-center shadow-sm transition hover:-translate-y-1 hover:border-orange-200 hover:shadow-md"
            >
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-orange-50 text-3xl transition group-hover:scale-110">
                {category.emoji}
              </div>

              <p className="mt-3 text-sm font-semibold text-zinc-800">
                {category.name}
              </p>
            </Link>
          ))}
        </div>
      </section>

      {/* ================= RESTAURANTS ================= */}

      <section className="bg-zinc-50 py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          
          <div className="flex items-end justify-between">
            <div>
              <p className="text-sm font-semibold text-orange-500">
                Top picks
              </p>

              <h2 className="mt-1 text-2xl font-bold text-zinc-900 sm:text-3xl">
                Featured restaurants
              </h2>

              <p className="mt-2 text-sm text-zinc-500">
                Popular restaurants loved by foodies.
              </p>
            </div>

            <Link
              to="/restaurants"
              className="hidden items-center gap-1 text-sm font-semibold text-orange-500 sm:flex"
            >
              View all
              <ArrowRight size={16} />
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {restaurants.slice(0, 6).map((restaurant) => (
              <RestaurantCard
                key={restaurant.id}
                restaurant={restaurant}
              />
            ))}
          </div>
        </div>
      </section>

      {/* ================= POPULAR FOOD ================= */}

      <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        
        <div className="flex items-end justify-between">
          <div>
            <p className="text-sm font-semibold text-orange-500">
              Hungry?
            </p>

            <h2 className="mt-1 text-2xl font-bold text-zinc-900 sm:text-3xl">
              Popular food items
            </h2>

            <p className="mt-2 text-sm text-zinc-500">
              Customer favorites you should try.
            </p>
          </div>
        </div>

        <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {foods
            .filter((food) => food.isPopular)
            .slice(0, 8)
            .map((food) => (
              <FoodCard
                key={food.id}
                food={food}
              />
            ))}
        </div>
      </section>

      {/* ================= OFFER ================= */}

      <section className="mx-auto max-w-7xl px-4 pb-14 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-zinc-900 px-6 py-12 sm:px-10">
          
          <div className="relative z-10 max-w-xl">
            <span className="rounded-full bg-orange-500 px-4 py-2 text-xs font-bold uppercase tracking-wide text-white">
              Limited Offer
            </span>

            <h2 className="mt-5 text-3xl font-black text-white sm:text-4xl">
              Get 30% OFF on your first order
            </h2>

            <p className="mt-4 text-sm leading-6 text-zinc-400 sm:text-base">
              Discover amazing restaurants and enjoy your
              favorite meals with an exclusive discount.
            </p>

            <Link
              to="/restaurants"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-orange-500 px-6 py-3 text-sm font-bold text-white transition hover:bg-orange-600"
            >
              Explore restaurants
              <ArrowRight size={17} />
            </Link>
          </div>

          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-orange-500/20" />

          <div className="pointer-events-none absolute -bottom-32 right-20 h-72 w-72 rounded-full bg-orange-500/10" />
        </div>
      </section>
    </div>
  );
};

export default Home;