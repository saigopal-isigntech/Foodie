import {
  Mail,
  MapPin,
  Phone,
  Share2,
} from "lucide-react";

import Logo from "@/components/common/Logo";

const Footer = () => {
  return (
    <footer className="mt-16 border-t border-zinc-200 bg-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">

        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div>
            <Logo />

            <p className="mt-5 max-w-xs text-sm leading-6 text-zinc-500">
              Discover delicious food, explore amazing restaurants
              and enjoy your favorite meals delivered to your
              doorstep.
            </p>

            {/* Social buttons */}
            <div className="mt-5 flex items-center gap-2">
              <button
                type="button"
                aria-label="Social media"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition hover:bg-orange-50 hover:text-orange-500"
              >
                <Share2 size={17} />
              </button>

              <button
                type="button"
                aria-label="Email"
                className="flex h-9 w-9 items-center justify-center rounded-full bg-zinc-100 text-zinc-600 transition hover:bg-orange-50 hover:text-orange-500"
              >
                <Mail size={17} />
              </button>
            </div>
          </div>

          {/* Company */}
          <div>
            <h3 className="text-sm font-bold text-zinc-900">
              Company
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-zinc-500">
              <li>
                <a
                  href="#"
                  className="transition hover:text-orange-500"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-orange-500"
                >
                  Careers
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-orange-500"
                >
                  Contact
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-orange-500"
                >
                  Partner With Us
                </a>
              </li>
            </ul>
          </div>

          {/* Support */}
          <div>
            <h3 className="text-sm font-bold text-zinc-900">
              Support
            </h3>

            <ul className="mt-5 space-y-3 text-sm text-zinc-500">
              <li>
                <a
                  href="#"
                  className="transition hover:text-orange-500"
                >
                  Help Center
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-orange-500"
                >
                  Privacy Policy
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-orange-500"
                >
                  Terms & Conditions
                </a>
              </li>

              <li>
                <a
                  href="#"
                  className="transition hover:text-orange-500"
                >
                  Refund Policy
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-bold text-zinc-900">
              Contact Us
            </h3>

            <div className="mt-5 space-y-4 text-sm text-zinc-500">

              <div className="flex gap-3">
                <MapPin
                  size={18}
                  className="mt-0.5 shrink-0 text-orange-500"
                />

                <span>
                  Hyderabad, Telangana, India
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Phone
                  size={18}
                  className="text-orange-500"
                />

                <span>
                  +91 98765 43210
                </span>
              </div>

              <div className="flex items-center gap-3">
                <Mail
                  size={18}
                  className="text-orange-500"
                />

                <span>
                  hello@foodie.com
                </span>
              </div>

            </div>
          </div>
        </div>

        {/* Bottom */}
        <div className="mt-10 flex flex-col gap-3 border-t border-zinc-100 pt-6 text-sm text-zinc-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {new Date().getFullYear()} Foodie. All rights reserved.
          </p>

          <p>
            Made with ❤️ for food lovers.
          </p>
        </div>

      </div>
    </footer>
  );
};

export default Footer;