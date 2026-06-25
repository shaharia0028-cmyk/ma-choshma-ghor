"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ShieldCheck, Truck, RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/Button";

const trustStrip = [
  { icon: ShieldCheck, label: "Genuine UV400 Protection" },
  { icon: Truck, label: "Nationwide Delivery" },
  { icon: RotateCcw, label: "7-Day Easy Return" },
];

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-paper">
      <div className="container-content grid items-center gap-12 py-16 lg:grid-cols-2 lg:py-24">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: "easeOut" }}
        >
          <span className="eyebrow">Bangladesh's Trusted Optical Store</span>
          <h1 className="mt-4 max-w-xl font-display text-4xl font-semibold leading-[1.1] text-ink sm:text-5xl lg:text-[3.4rem]">
            See The World Clearly With Ma Choshma Ghor
          </h1>
          <p className="mt-5 max-w-md text-base text-charcoal/70">
            Premium eyewear for every vision — sunglasses, power glasses, and contact
            lenses, fitted with care and delivered across Bangladesh.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="/shop">
              <Button size="lg">Shop the Collection</Button>
            </Link>
            <Link href="/power-glasses">
              <Button size="lg" variant="outline">
                Find Your Power Glasses
              </Button>
            </Link>
          </div>

          <dl className="mt-12 grid grid-cols-1 gap-4 border-t border-ink/10 pt-6 sm:grid-cols-3">
            {trustStrip.map(({ icon: Icon, label }) => (
              <div key={label} className="flex items-center gap-2.5">
                <Icon size={18} className="shrink-0 text-copper-600" />
                <span className="text-xs font-medium text-charcoal/70">{label}</span>
              </div>
            ))}
          </dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.7, ease: "easeOut", delay: 0.1 }}
          className="relative mx-auto aspect-square w-full max-w-md lg:max-w-lg"
        >
          <div className="lens-ring absolute inset-8 animate-floatY rounded-full">
            <Image
              src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&w=900&q=80"
              alt="Premium aviator sunglasses by Ma Choshma Ghor"
              fill
              priority
              sizes="(max-width: 1024px) 90vw, 500px"
              className="rounded-full object-cover"
            />
          </div>
          <svg
            className="absolute inset-0 -z-10 h-full w-full animate-ringSpin text-copper-200/70"
            viewBox="0 0 200 200"
            fill="none"
          >
            <circle cx="100" cy="100" r="98" stroke="currentColor" strokeWidth="1" strokeDasharray="2 8" />
          </svg>
        </motion.div>
      </div>
    </section>
  );
}
