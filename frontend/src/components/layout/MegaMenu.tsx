"use client";

import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const columns = [
  {
    title: "Sunglasses",
    href: "/sunglasses",
    links: [
      { label: "Aviator", href: "/sunglasses?shape=aviator" },
      { label: "Round", href: "/sunglasses?shape=round" },
      { label: "Square", href: "/sunglasses?shape=square" },
      { label: "Polarized", href: "/sunglasses?feature=polarized" },
    ],
  },
  {
    title: "Power Glasses",
    href: "/power-glasses",
    links: [
      { label: "Single Vision", href: "/power-glasses?type=single-vision" },
      { label: "Progressive", href: "/power-glasses?type=progressive" },
      { label: "Blue-Light", href: "/power-glasses?feature=blue-light" },
      { label: "Kids", href: "/power-glasses?audience=kids" },
    ],
  },
  {
    title: "Contact Lenses",
    href: "/contact-lenses",
    links: [
      { label: "Daily Disposable", href: "/contact-lenses?type=daily" },
      { label: "Monthly", href: "/contact-lenses?type=monthly" },
      { label: "Toric (Astigmatism)", href: "/contact-lenses?type=toric" },
      { label: "Coloured", href: "/contact-lenses?type=coloured" },
    ],
  },
];

export function MegaMenu({ onNavigate }: { onNavigate?: () => void }) {
  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.18, ease: "easeOut" }}
        className="absolute left-0 right-0 top-full border-t border-ink/5 bg-white shadow-lift"
      >
        <div className="container-content grid grid-cols-4 gap-8 py-10">
          {columns.map((col) => (
            <div key={col.title}>
              <Link
                href={col.href}
                onClick={onNavigate}
                className="eyebrow inline-block hover:text-copper-700"
              >
                {col.title}
              </Link>
              <ul className="mt-4 space-y-2.5">
                {col.links.map((l) => (
                  <li key={l.label}>
                    <Link
                      href={l.href}
                      onClick={onNavigate}
                      className="text-sm text-charcoal/80 transition-colors hover:text-ink"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <Link
            href="/shop"
            onClick={onNavigate}
            className="group relative block overflow-hidden rounded-lg bg-mist"
          >
            <Image
              src="https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=600&q=80"
              alt="Featured eyewear collection"
              width={600}
              height={400}
              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-transparent" />
            <span className="absolute bottom-4 left-4 text-sm font-medium text-white">
              Shop the full collection →
            </span>
          </Link>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
