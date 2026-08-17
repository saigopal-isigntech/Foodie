// import {
//   Heart,
//   Menu,
//   ShoppingCart,
//   User,
//   X,
// } from "lucide-react";
// import { Link, NavLink } from "react-router-dom";
// import { useState } from "react";

// import { useCart } from "@/context/CartContext";

// const Navbar = () => {
//   const [mobileMenuOpen, setMobileMenuOpen] =
//     useState(false);

//   const { itemCount } = useCart();

//   const navLinkClass = ({
//     isActive,
//   }: {
//     isActive: boolean;
//   }) =>
//     `text-sm font-semibold transition ${
//       isActive
//         ? "text-orange-500"
//         : "text-zinc-600 hover:text-orange-500"
//     }`;

//   return (
//     <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur">
//       <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

//         {/* Logo */}
//         <Link
//           to="/"
//           className="flex items-center gap-2"
//         >
//           <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-lg">
//             🍴
//           </div>

//           <span className="text-xl font-black tracking-tight text-zinc-900">
//             Foodie
//           </span>
//         </Link>

//         {/* Desktop Navigation */}
//         <nav className="hidden items-center gap-7 md:flex">
//           <NavLink
//             to="/"
//             className={navLinkClass}
//           >
//             Home
//           </NavLink>

//           <NavLink
//             to="/restaurants"
//             className={navLinkClass}
//           >
//             Restaurants
//           </NavLink>

//           <NavLink
//             to="/orders"
//             className={navLinkClass}
//           >
//             Orders
//           </NavLink>

//           <NavLink
//             to="/profile"
//             className={navLinkClass}
//           >
//             Profile
//           </NavLink>
//         </nav>

//         {/* Right Actions */}
//         <div className="flex items-center gap-2">

//           {/* Wishlist */}
//           <button
//             type="button"
//             className="hidden h-10 w-10 items-center justify-center rounded-xl text-zinc-600 transition hover:bg-orange-50 hover:text-orange-500 sm:flex"
//             aria-label="Wishlist"
//           >
//             <Heart size={20} />
//           </button>

//           {/* Cart */}
//           <Link
//             to="/cart"
//             className="relative flex h-10 w-10 items-center justify-center rounded-xl text-zinc-700 transition hover:bg-orange-50 hover:text-orange-500"
//             aria-label="Shopping cart"
//           >
//             <ShoppingCart size={21} />

//             {itemCount > 0 && (
//               <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
//                 {itemCount > 99 ? "99+" : itemCount}
//               </span>
//             )}
//           </Link>

//           {/* Mobile Menu */}
//           <button
//             type="button"
//             onClick={() =>
//               setMobileMenuOpen(
//                 (current) => !current,
//               )
//             }
//             className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-700 transition hover:bg-zinc-100 md:hidden"
//             aria-label="Toggle navigation menu"
//             aria-expanded={mobileMenuOpen}
//           >
//             {mobileMenuOpen ? (
//               <X size={22} />
//             ) : (
//               <Menu size={22} />
//             )}
//           </button>
//         </div>
//       </div>

//       {/* Mobile Navigation */}
//       {mobileMenuOpen && (
//         <div className="border-t border-zinc-200 bg-white md:hidden">
//           <nav className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">

//             <NavLink
//               to="/"
//               onClick={() => setMobileMenuOpen(false)}
//               className={navLinkClass}
//             >
//               Home
//             </NavLink>

//             <NavLink
//               to="/restaurants"
//               onClick={() => setMobileMenuOpen(false)}
//               className={navLinkClass}
//             >
//               Restaurants
//             </NavLink>

//             <NavLink
//               to="/orders"
//               onClick={() => setMobileMenuOpen(false)}
//               className={navLinkClass}
//             >
//               Orders
//             </NavLink>

//             <NavLink
//               to="/profile"
//               onClick={() => setMobileMenuOpen(false)}
//               className={navLinkClass}
//             >
//               Profile
//             </NavLink>

//             <Link
//               to="/cart"
//               onClick={() => setMobileMenuOpen(false)}
//               className="mt-2 flex items-center justify-between rounded-xl bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-600"
//             >
//               <span>Shopping Cart</span>

//               <span>
//                 {itemCount}{" "}
//                 {itemCount === 1 ? "item" : "items"}
//               </span>
//             </Link>
//           </nav>
//         </div>
//       )}
//     </header>
//   );
// };

// export default Navbar;



import {
  Heart,
  Home,
  Menu,
  ShoppingBag,
  ShoppingCart,
  User,
  UtensilsCrossed,
  X,
} from "lucide-react";
import { Link, NavLink } from "react-router-dom";
import { useState } from "react";

import { useCart } from "@/context/CartContext";

const Navbar = () => {
  const [mobileMenuOpen, setMobileMenuOpen] =
    useState(false);

  const { itemCount } = useCart();

  const navLinkClass = ({
    isActive,
  }: {
    isActive: boolean;
  }) =>
    `relative flex items-center gap-2 px-1 py-2 text-sm font-semibold transition-colors ${
      isActive
        ? "text-orange-500"
        : "text-zinc-600 hover:text-orange-500"
    }`;

  const mobileNavLinkClass = ({
    isActive,
  }: {
    isActive: boolean;
  }) =>
    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-semibold transition ${
      isActive
        ? "bg-orange-50 text-orange-500"
        : "text-zinc-700 hover:bg-zinc-50 hover:text-orange-500"
    }`;

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 shadow-sm backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* ================= LOGO ================= */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="group flex items-center gap-2.5"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm transition group-hover:scale-105 group-hover:bg-orange-600">
            <UtensilsCrossed size={21} />
          </div>

          <div className="flex flex-col leading-none">
            <span className="text-xl font-black tracking-tight text-zinc-900">
              Foodie
            </span>

            <span className="hidden text-[10px] font-medium text-zinc-400 sm:block">
              Good food. Good mood.
            </span>
          </div>
        </Link>

        {/* ================= DESKTOP NAVIGATION ================= */}
        <nav className="hidden items-center gap-6 md:flex lg:gap-8">
          <NavLink to="/" className={navLinkClass}>
            {({ isActive }) => (
              <>
                <Home size={17} />
                <span>Home</span>

                {isActive && (
                  <span className="absolute -bottom-[21px] left-0 right-0 h-0.5 rounded-full bg-orange-500" />
                )}
              </>
            )}
          </NavLink>

          <NavLink
            to="/restaurants"
            className={navLinkClass}
          >
            {({ isActive }) => (
              <>
                <UtensilsCrossed size={17} />
                <span>Restaurants</span>

                {isActive && (
                  <span className="absolute -bottom-[21px] left-0 right-0 h-0.5 rounded-full bg-orange-500" />
                )}
              </>
            )}
          </NavLink>

          <NavLink to="/orders" className={navLinkClass}>
            {({ isActive }) => (
              <>
                <ShoppingBag size={17} />
                <span>Orders</span>

                {isActive && (
                  <span className="absolute -bottom-[21px] left-0 right-0 h-0.5 rounded-full bg-orange-500" />
                )}
              </>
            )}
          </NavLink>

          <NavLink to="/profile" className={navLinkClass}>
            {({ isActive }) => (
              <>
                <User size={17} />
                <span>Profile</span>

                {isActive && (
                  <span className="absolute -bottom-[21px] left-0 right-0 h-0.5 rounded-full bg-orange-500" />
                )}
              </>
            )}
          </NavLink>
        </nav>

        {/* ================= RIGHT ACTIONS ================= */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Wishlist */}
          <button
            type="button"
            className="hidden h-10 w-10 items-center justify-center rounded-xl text-zinc-600 transition hover:bg-orange-50 hover:text-orange-500 sm:flex"
            aria-label="Wishlist"
          >
            <Heart size={20} />
          </button>

          {/* Cart */}
          <Link
            to="/cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-xl text-zinc-700 transition hover:bg-orange-50 hover:text-orange-500"
            aria-label="Shopping cart"
          >
            <ShoppingCart size={21} />

            {itemCount > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </Link>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() =>
              setMobileMenuOpen(
                (current) => !current,
              )
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-700 transition hover:bg-zinc-100 hover:text-orange-500 md:hidden"
            aria-label={
              mobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? (
              <X size={22} />
            ) : (
              <Menu size={22} />
            )}
          </button>
        </div>
      </div>

      {/* ================= MOBILE NAVIGATION ================= */}
      <div
        className={`overflow-hidden border-t border-zinc-200 bg-white transition-all duration-200 md:hidden ${
          mobileMenuOpen
            ? "max-h-[500px] opacity-100"
            : "max-h-0 border-t-0 opacity-0"
        }`}
      >
        <nav className="mx-auto flex max-w-7xl flex-col gap-1 px-4 py-4 sm:px-6">
          <NavLink
            to="/"
            onClick={closeMobileMenu}
            className={mobileNavLinkClass}
          >
            <Home size={18} />
            <span>Home</span>
          </NavLink>

          <NavLink
            to="/restaurants"
            onClick={closeMobileMenu}
            className={mobileNavLinkClass}
          >
            <UtensilsCrossed size={18} />
            <span>Restaurants</span>
          </NavLink>

          <NavLink
            to="/orders"
            onClick={closeMobileMenu}
            className={mobileNavLinkClass}
          >
            <ShoppingBag size={18} />
            <span>Orders</span>
          </NavLink>

          <NavLink
            to="/profile"
            onClick={closeMobileMenu}
            className={mobileNavLinkClass}
          >
            <User size={18} />
            <span>Profile</span>
          </NavLink>

          <Link
            to="/cart"
            onClick={closeMobileMenu}
            className="mt-2 flex items-center justify-between rounded-xl bg-orange-500 px-4 py-3 text-sm font-semibold text-white transition hover:bg-orange-600"
          >
            <span className="flex items-center gap-3">
              <ShoppingCart size={18} />
              <span>Shopping Cart</span>
            </span>

            <span className="rounded-full bg-white/20 px-2 py-1 text-xs">
              {itemCount}{" "}
              {itemCount === 1 ? "item" : "items"}
            </span>
          </Link>
        </nav>
      </div>
    </header>
  );
};

export default Navbar;