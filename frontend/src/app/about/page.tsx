import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = { title: "About Us", description: "Learn the story behind Ma Choshma Ghor — Bangladesh's trusted premium eyewear store." };

export default function AboutPage() {
  return (
    <div className="container-content py-14 lg:py-20">
      <div className="max-w-2xl">
        <span className="eyebrow">Our Story</span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink sm:text-4xl">
          Built for the way Bangladesh sees
        </h1>
        <p className="mt-5 text-base leading-relaxed text-charcoal/70">
          Ma Choshma Ghor started with a simple observation: finding well-made, fairly priced
          eyewear in Bangladesh meant travelling to specialist stores in a handful of cities — or
          ordering abroad and hoping the fit was right. We set out to fix that.
        </p>
        <p className="mt-4 text-base leading-relaxed text-charcoal/70">
          Today we carry curated collections of sunglasses, prescription power glasses, and
          contact lenses. Every product is tested for optical quality, and every power-glass
          order is reviewed by a registered optometrist before it ships.
        </p>
      </div>

      <div className="mt-14 grid gap-8 sm:grid-cols-3">
        {[
          { stat: "12,000+", label: "Happy customers" },
          { stat: "64", label: "Districts we deliver to" },
          { stat: "4.7 ★", label: "Average product rating" },
        ].map(({ stat, label }) => (
          <div key={label} className="rounded-xl bg-mist/60 p-8 text-center">
            <p className="font-display text-4xl font-semibold text-ink">{stat}</p>
            <p className="mt-1 text-sm text-charcoal/65">{label}</p>
          </div>
        ))}
      </div>

      <div className="mt-16 grid items-center gap-10 lg:grid-cols-2">
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl">
          <Image
            src="https://images.unsplash.com/photo-1577803645773-f96470509666?auto=format&fit=crop&w=900&q=80"
            alt="Our eyewear collection displayed elegantly"
            fill className="object-cover"
          />
        </div>
        <div>
          <span className="eyebrow">Our Commitment</span>
          <h2 className="mt-3 font-display text-2xl font-semibold text-ink">Quality without compromise</h2>
          <p className="mt-4 text-sm leading-relaxed text-charcoal/70">
            We only stock frames that meet our durability standards and lenses that carry verifiable
            UV or optical coatings. If it doesn't pass our checks, it doesn't reach your door.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-charcoal/70">
            Our optometrists are available via chat and video call to help you choose the right
            power, frame shape, and lens type — at no extra cost.
          </p>
        </div>
      </div>
    </div>
  );
}
