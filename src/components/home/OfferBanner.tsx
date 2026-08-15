import {
  ArrowRight,
  Gift,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";

import { Button } from "@/components/ui/button";

const OfferBanner = () => {
  const navigate = useNavigate();

  return (
    <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 lg:px-8">
      <div className="relative overflow-hidden rounded-3xl bg-orange-500 px-6 py-10 shadow-xl sm:px-10 lg:px-14">
        <div className="absolute -right-20 -top-20 h-60 w-60 rounded-full bg-white/10" />
        <div className="absolute -bottom-24 left-1/3 h-64 w-64 rounded-full bg-white/5" />

        <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="flex items-start gap-4">
            <div className="hidden h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-white/15 text-white sm:flex">
              <Gift size={28} />
            </div>

            <div>
              <div className="mb-2 flex items-center gap-2 text-sm font-semibold text-orange-100">
                <Sparkles size={15} />
                LIMITED TIME OFFER
              </div>

              <h2 className="text-2xl font-black text-white sm:text-3xl">
                Get 30% OFF your first order
              </h2>

              <p className="mt-2 max-w-xl text-sm leading-6 text-orange-100">
                Discover something delicious today and save on your
                first Foodie order.
              </p>
            </div>
          </div>

          <Button
            onClick={() => navigate("/restaurants")}
            className="h-12 shrink-0 rounded-xl bg-white px-6 font-bold text-orange-500 shadow-lg hover:bg-orange-50"
          >
            Order Now
            <ArrowRight size={18} />
          </Button>
        </div>
      </div>
    </section>
  );
};

export default OfferBanner;