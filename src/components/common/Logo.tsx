import { Utensils } from "lucide-react";
import { Link } from "react-router-dom";

const Logo = () => {
  return (
    <Link
      to="/"
      className="flex items-center gap-2.5"
      aria-label="Foodie Home"
    >
      <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm">
        <Utensils size={21} strokeWidth={2.5} />
      </div>

      <div className="flex flex-col leading-none">
        <span className="text-xl font-extrabold tracking-tight text-zinc-900">
          Foodie
        </span>

        <span className="mt-1 text-[10px] font-medium uppercase tracking-[0.18em] text-orange-500">
          Eat. Enjoy. Repeat.
        </span>
      </div>
    </Link>
  );
};

export default Logo;