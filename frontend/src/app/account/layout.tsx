"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { User, Package, Heart, MapPin, Lock } from "lucide-react";
import { cn } from "@/lib/utils";

const nav = [
  { href: "/account/profile", icon: User, label: "My Profile" },
  { href: "/account/orders", icon: Package, label: "Order History" },
  { href: "/account/wishlist", icon: Heart, label: "Wishlist" },
  { href: "/account/addresses", icon: MapPin, label: "Saved Addresses" },
  { href: "/account/change-password", icon: Lock, label: "Change Password" },
];

export default function AccountLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();

  return (
    <div className="container-content py-10 lg:py-14">
      <h1 className="font-display text-2xl font-semibold text-ink">My Account</h1>
      <div className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr]">
        <aside>
          <nav className="flex flex-row gap-1 overflow-x-auto lg:flex-col">
            {nav.map(({ href, icon: Icon, label }) => (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex shrink-0 items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors",
                  pathname === href
                    ? "bg-ink text-paper"
                    : "text-charcoal/70 hover:bg-mist hover:text-ink"
                )}
              >
                <Icon size={16} />
                {label}
              </Link>
            ))}
          </nav>
        </aside>
        <main>{children}</main>
      </div>
    </div>
  );
}
