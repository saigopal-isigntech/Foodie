import { ArrowRight, MapPin, Search, Sparkles } from "lucide-react";
import { useState } from "react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

const HeroSection = () => {
  const [search, setSearch] = useState("");

  const navigate = useNavigate();

  const handleSearch = () => {
    const query = search.trim();

    if (query) {
      navigate(`/restaurants?search=${encodeURIComponent(query)}`);
    } else {
      navigate("/restaurants");
    }
  };

  return (
    <section className="relative overflow-hidden bg-zinc-950">
      {/* Decorative elements */}
      <div className="absolute -right-32 -top-32 h-80 w-80 rounded-full bg-orange-500/20 blur-3xl" />
      <div className="absolute -bottom-40 -left-20 h-96 w-96 rounded-full bg-orange-400/10 blur-3xl" />

      <div className="relative mx-auto grid min-h-[570px] max-w-7xl items-center gap-10 px-4 py-16 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-20">
        
        {/* Content */}
        <div className="max-w-xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-orange-400/20 bg-orange-500/10 px-3 py-1.5 text-xs font-semibold text-orange-300">
            <Sparkles size={14} />
            Delicious food, delivered fast
          </div>

          <h1 className="text-4xl font-black leading-tight tracking-tight text-white sm:text-5xl lg:text-6xl">
            Good food.
            <span className="block text-orange-500">
              Good mood.
            </span>
          </h1>

          <p className="mt-5 max-w-lg text-base leading-7 text-zinc-400 sm:text-lg">
            Discover the best restaurants around you, explore
            delicious dishes and get your favorite meals delivered
            right to your doorstep.
          </p>

          {/* Search */}
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <div className="relative flex-1">
              <Search
                size={20}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-zinc-400"
              />

              <Input
                value={search}
                onChange={(event) =>
                  setSearch(event.target.value)
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    handleSearch();
                  }
                }}
                placeholder="Search restaurants, food or cuisine"
                className="h-14 border-0 bg-white pl-12 pr-4 text-zinc-900 shadow-xl placeholder:text-zinc-400 focus-visible:ring-2 focus-visible:ring-orange-500"
              />
            </div>

            <Button
              onClick={handleSearch}
              className="h-14 rounded-xl bg-orange-500 px-6 font-semibold text-white shadow-lg shadow-orange-500/20 hover:bg-orange-600"
            >
              Search
              <ArrowRight size={18} />
            </Button>
          </div>

          {/* Location */}
          <div className="mt-5 flex items-center gap-2 text-sm text-zinc-500">
            <MapPin size={16} className="text-orange-500" />
            <span>Delivering deliciousness near you</span>
          </div>
        </div>

        {/* Visual */}
        <div className="relative hidden lg:block">
          <div className="relative mx-auto h-[430px] w-[430px]">
            
            {/* Main circle */}
            <div className="absolute inset-8 overflow-hidden rounded-full border-8 border-white/5 shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1547592180-85f173990554?auto=format&fit=crop&w=900&q=85"
                alt="Delicious healthy food"
                className="h-full w-full object-cover"
              />
            </div>

            {/* Rating badge */}
            <div className="absolute right-0 top-16 rounded-2xl bg-white p-4 shadow-2xl">
              <div className="text-xs text-zinc-400">
                Customer rating
              </div>

              <div className="mt-1 flex items-center gap-1">
                <span className="text-lg font-bold text-zinc-900">
                  4.9
                </span>

                <span className="text-sm text-orange-500">
                  ★★★★★
                </span>
              </div>
            </div>

            {/* Delivery badge */}
            <div className="absolute bottom-14 left-0 rounded-2xl bg-white p-4 shadow-2xl">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-green-50 text-lg">
                  🚴
                </div>

                <div>
                  <p className="text-xs text-zinc-400">
                    Average delivery
                  </p>

                  <p className="font-bold text-zinc-900">
                    25-30 min
                  </p>
                </div>
              </div>
            </div>

            {/* Decorative circle */}
            <div className="absolute -bottom-3 -right-3 h-20 w-20 rounded-full border-4 border-orange-500/30" />
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;