import {
  Home,
  ShoppingBag,
  Store,
  User,
} from "lucide-react";
import { NavLink } from "react-router-dom";

const MobileBottomNav = () => {
  const items = [
    {
      label: "Home",
      path: "/",
      icon: Home,
    },
    {
      label: "Explore",
      path: "/restaurants",
      icon: Store,
    },
    {
      label: "Cart",
      path: "/cart",
      icon: ShoppingBag,
    },
    {
      label: "Profile",
      path: "/profile",
      icon: User,
    },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 border-t border-zinc-200 bg-white/95 px-2 pb-safe backdrop-blur md:hidden">
      <div className="mx-auto flex max-w-md items-center justify-around py-2">
        {items.map((item) => {
          const Icon = item.icon;

          return (
            <NavLink
              key={item.path}
              to={item.path}
              className={({ isActive }) =>
                `flex min-w-16 flex-col items-center gap-1 rounded-xl px-3 py-1.5 text-[10px] font-medium transition ${
                  isActive
                    ? "text-orange-500"
                    : "text-zinc-400 hover:text-zinc-700"
                }`
              }
            >
              <Icon size={20} />

              <span>{item.label}</span>

              {item.label === "Cart" && (
                <span className="absolute ml-6 -mt-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-orange-500 px-1 text-[9px] font-bold text-white">
                  0
                </span>
              )}
            </NavLink>
          );
        })}
      </div>
    </nav>
  );
};

export default MobileBottomNav;