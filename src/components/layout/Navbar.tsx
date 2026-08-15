import {
  Heart,
  Menu,
  ShoppingCart,
  User,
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
    `text-sm font-semibold transition ${
      isActive
        ? "text-orange-500"
        : "text-zinc-600 hover:text-orange-500"
    }`;

  return (
    <header className="sticky top-0 z-50 border-b border-zinc-200 bg-white/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

        {/* Logo */}
        <Link
          to="/"
          className="flex items-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-lg">
            🍴
          </div>

          <span className="text-xl font-black tracking-tight text-zinc-900">
            Foodie
          </span>
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-7 md:flex">
          <NavLink
            to="/"
            className={navLinkClass}
          >
            Home
          </NavLink>

          <NavLink
            to="/restaurants"
            className={navLinkClass}
          >
            Restaurants
          </NavLink>

          <NavLink
            to="/orders"
            className={navLinkClass}
          >
            Orders
          </NavLink>

          <NavLink
            to="/profile"
            className={navLinkClass}
          >
            Profile
          </NavLink>
        </nav>

        {/* Right Actions */}
        <div className="flex items-center gap-2">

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
              <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-orange-500 px-1 text-[10px] font-bold text-white ring-2 ring-white">
                {itemCount > 99 ? "99+" : itemCount}
              </span>
            )}
          </Link>

          {/* Mobile Menu */}
          <button
            type="button"
            onClick={() =>
              setMobileMenuOpen(
                (current) => !current,
              )
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl text-zinc-700 transition hover:bg-zinc-100 md:hidden"
            aria-label="Toggle navigation menu"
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

      {/* Mobile Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-zinc-200 bg-white md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-4 sm:px-6">

            <NavLink
              to="/"
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass}
            >
              Home
            </NavLink>

            <NavLink
              to="/restaurants"
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass}
            >
              Restaurants
            </NavLink>

            <NavLink
              to="/orders"
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass}
            >
              Orders
            </NavLink>

            <NavLink
              to="/profile"
              onClick={() => setMobileMenuOpen(false)}
              className={navLinkClass}
            >
              Profile
            </NavLink>

            <Link
              to="/cart"
              onClick={() => setMobileMenuOpen(false)}
              className="mt-2 flex items-center justify-between rounded-xl bg-orange-50 px-4 py-3 text-sm font-semibold text-orange-600"
            >
              <span>Shopping Cart</span>

              <span>
                {itemCount}{" "}
                {itemCount === 1 ? "item" : "items"}
              </span>
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Navbar;