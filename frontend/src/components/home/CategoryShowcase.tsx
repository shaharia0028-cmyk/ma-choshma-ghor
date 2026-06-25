import Link from "next/link";
import Image from "next/image";

const categories = [
  {
    name: "Sunglasses",
    href: "/sunglasses",
    description: "Polarized, UV400-rated frames in classic and modern silhouettes.",
    image: "photo-1572635196237-14b3f281503f",
  },
  {
    name: "Power Glasses",
    href: "/power-glasses",
    description: "Single-vision, progressive, and blue-light lenses fitted to you.",
    image: "photo-1633621641958-aa0bb471a5dd",
  },
  {
    name: "Contact Lenses",
    href: "/contact-lenses",
    description: "Daily, monthly, and toric lenses for everyday comfort.",
    image: "photo-1587854692152-cbe660dbde88",
  },
];

export function CategoryShowcase() {
  return (
    <section className="container-content py-16 lg:py-24">
      <div className="flex items-end justify-between">
        <div>
          <span className="eyebrow">Shop by Category</span>
          <h2 className="mt-2 text-2xl font-semibold text-ink sm:text-3xl">Made for the way you see</h2>
        </div>
      </div>

      <div className="mt-9 grid gap-5 sm:grid-cols-3">
        {categories.map((cat) => (
          <Link
            key={cat.name}
            href={cat.href}
            className="group relative flex aspect-[3/4] flex-col justify-end overflow-hidden rounded-lg"
          >
            <Image
              src={`https://images.unsplash.com/${cat.image}?auto=format&fit=crop&w=700&q=80`}
              alt={cat.name}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              className="object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-ink/85 via-ink/10 to-transparent" />
            <div className="relative p-6 text-white">
              <h3 className="font-display text-xl font-semibold">{cat.name}</h3>
              <p className="mt-1.5 max-w-[85%] text-sm text-white/75">{cat.description}</p>
              <span className="mt-4 inline-block text-xs font-semibold uppercase tracking-wide text-copper-300 transition-transform group-hover:translate-x-1">
                Shop now →
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}
