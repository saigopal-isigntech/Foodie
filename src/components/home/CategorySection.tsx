import { ArrowRight } from "lucide-react";
import { useNavigate } from "react-router-dom";

import { categories } from "@/data/categories";

const CategorySection = () => {
  const navigate = useNavigate();

  return (
    <section className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
      <div className="mb-7 flex items-end justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-orange-500">
            Explore
          </p>

          <h2 className="mt-1 text-2xl font-bold tracking-tight text-zinc-900 sm:text-3xl">
            What are you craving?
          </h2>
        </div>

        <button
          type="button"
          onClick={() => navigate("/restaurants")}
          className="hidden items-center gap-1 text-sm font-semibold text-orange-500 transition hover:text-orange-600 sm:flex"
        >
          View all
          <ArrowRight size={16} />
        </button>
      </div>

      <div className="grid grid-cols-4 gap-3 sm:grid-cols-4 md:grid-cols-8 md:gap-4">
        {categories.map((category) => (
          <button
            key={category.id}
            type="button"
            onClick={() =>
              navigate(
                `/restaurants?category=${encodeURIComponent(category.name)}`,
              )
            }
            className="group flex flex-col items-center gap-2"
          >
            <div
              className={`flex h-16 w-16 items-center justify-center rounded-2xl text-3xl shadow-sm transition duration-300 group-hover:-translate-y-1 group-hover:shadow-md sm:h-20 sm:w-20 ${category.color}`}
            >
              {category.icon}
            </div>

            <span className="text-xs font-semibold text-zinc-700 transition group-hover:text-orange-500 sm:text-sm">
              {category.name}
            </span>
          </button>
        ))}
      </div>
    </section>
  );
};

export default CategorySection;