import Link from "next/link";
import { Facebook, Instagram, Youtube } from "lucide-react";
import { LensMark } from "@/components/ui/LensMark";

const columns = [
  {
    title: "Shop",
    links: [
      { label: "Sunglasses", href: "/sunglasses" },
      { label: "Power Glasses", href: "/power-glasses" },
      { label: "Contact Lenses", href: "/contact-lenses" },
      { label: "All Products", href: "/shop" },
    ],
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Blog", href: "/blog" },
      { label: "Contact Us", href: "/contact" },
      { label: "FAQ", href: "/faq" },
    ],
  },
  {
    title: "Policies",
    links: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-conditions" },
      { label: "Shipping Policy", href: "/shipping-policy" },
      { label: "Return Policy", href: "/return-policy" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-ink/5 bg-ink text-paper/80">
      <div className="container-content grid gap-12 py-16 lg:grid-cols-[1.4fr_3fr]">
        <div>
          <Link href="/" className="flex items-center gap-2 text-paper">
            <LensMark className="text-copper-400" />
            <span className="font-display text-lg font-semibold">Ma Choshma Ghor</span>
          </Link>
          <p className="mt-4 max-w-xs text-sm text-paper/60">
            Premium eyewear for every vision — sunglasses, power glasses, and contact
            lenses, trusted across Bangladesh.
          </p>
          <div className="mt-6 flex gap-3">
            {[Facebook, Instagram, Youtube].map((Icon, i) => (
              <a
                key={i}
                href="#"
                aria-label="Social link"
                className="flex h-9 w-9 items-center justify-center rounded-full border border-paper/15 hover:border-copper-400 hover:text-copper-400"
              >
                <Icon size={15} />
              </a>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-2 gap-8 sm:grid-cols-3">
          {columns.map((col) => (
            <div key={col.title}>
              <h4 className="text-xs font-semibold uppercase tracking-[0.18em] text-paper/40">
                {col.title}
              </h4>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.href}>
                    <Link href={l.href} className="text-sm text-paper/70 hover:text-copper-300">
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      <div className="border-t border-paper/10">
        <div className="container-content flex flex-col items-center justify-between gap-4 py-6 sm:flex-row">
          <p className="text-xs text-paper/50">
            © {new Date().getFullYear()} Ma Choshma Ghor. All rights reserved.
          </p>
          <div className="flex items-center gap-3 text-xs text-paper/50">
            <span>We accept:</span>
            <div className="flex gap-2">
              {["SSLCommerz", "bKash", "Nagad", "COD"].map((m) => (
                <span key={m} className="rounded border border-paper/15 px-2 py-1">
                  {m}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
