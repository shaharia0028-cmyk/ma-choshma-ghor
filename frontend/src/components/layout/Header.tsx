"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { Search, Heart, ShoppingBag, User, Menu, X, ChevronDown } from "lucide-react";
import { LensMark } from "@/components/ui/LensMark";
import { MegaMenu } from "./MegaMenu";
import { useCart } from "@/context/CartContext";
import { useWishlist } from "@/context/WishlistContext";
import { cn } from "@/lib/utils";

const navLinks = [
  { label: "Sunglasses", href: "/sunglasses" },
  { label: "Power Glasses", href: "/power-glasses" },
  { label: "Contact Lenses", href: "/contact-lenses" },
  { label: "About", href: "/about" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();
  const { itemCount } = useCart();
  const { ids } = useWishlist();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => setMobileOpen(false), [pathname]);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full bg-white/95 backdrop-blur transition-shadow",
        scrolled && "shadow-card"
      )}
    >
      <div className="container-content flex h-20 items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-ink" aria-label="Ma Choshma Ghor home">
          <LensMark className="text-copper-600" />
          <span className="font-display text-lg font-semibold leading-none">
            Ma Choshma Ghor
          </span>
        </Link>

        <nav className="hidden items-center gap-9 lg:flex" onMouseLeave={() => setMenuOpen(false)}>
          <div className="relative" onMouseEnter={() => setMenuOpen(true)}>
            <button className="flex items-center gap-1 text-sm font-medium text-ink/90 hover:text-copper-600">
              Shop <ChevronDown size={14} className={cn("transition-transform", menuOpen && "rotate-180")} />
            </button>
            {menuOpen && <MegaMenu onNavigate={() => setMenuOpen(false)} />}
          </div>
          {navLinks.slice(0, -1).map((l) => (
            <Link key={l.href} href={l.href} className="text-sm font-medium text-ink/70 hover:text-ink">
              {l.label}
            </Link>
          ))}
          <Link href="/about" className="text-sm font-medium text-ink/70 hover:text-ink">
            About
          </Link>
        </nav>

        <div className="flex items-center gap-1.5">
          <button aria-label="Search" className="hidden h-10 w-10 items-center justify-center rounded-full hover:bg-mist sm:flex">
            <Search size={18} />
          </button>
          <Link
            href="/account/wishlist"
            aria-label="Wishlist"
            className="relative hidden h-10 w-10 items-center justify-center rounded-full hover:bg-mist sm:flex"
          >
            <Heart size={18} />
            {ids.length > 0 && (
              <span className="absolute right-1 top-1 flex h-4 w-4 items-center justify-center rounded-full bg-copper-500 text-[10px] font-semibold text-white">
                {ids.length}
              </span>
            )}
          </Link>
          <Link
            href="/account/profile"
            aria-label="Account"
            className="hidden h-10 w-10 items-center justify-center rounded-full hover:bg-mist sm:flex"
          >
            <User size={18} />
          </Link>
          <Link
            href="/cart"
            aria-label="Cart"
            className="relative flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist"
          >
            <ShoppingBag size={18} />
            {itemCount > 0 && (
              <span className="absolute right-0.5 top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-copper-500 text-[10px] font-semibold text-white">
                {itemCount}
              </span>
            )}
          </Link>
          <button
            aria-label="Toggle menu"
            className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-mist lg:hidden"
            onClick={() => setMobileOpen((o) => !o)}
          >
            {mobileOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-ink/5 bg-white px-5 py-4 lg:hidden">
          <nav className="flex flex-col gap-1">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                className="rounded px-2 py-2.5 text-sm font-medium text-ink hover:bg-mist"
              >
                {l.label}
              </Link>
            ))}
            <Link href="/account/profile" className="rounded px-2 py-2.5 text-sm font-medium text-ink hover:bg-mist">
              My Account
            </Link>
            <Link href="/account/wishlist" className="rounded px-2 py-2.5 text-sm font-medium text-ink hover:bg-mist">
              Wishlist
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}
