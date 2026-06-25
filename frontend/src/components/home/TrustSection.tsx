import { ShieldCheck, Stethoscope, Truck, Headset } from "lucide-react";

const items = [
  {
    icon: Stethoscope,
    title: "Certified Opticians",
    description: "Every prescription is checked by a registered optometrist before dispatch.",
  },
  {
    icon: ShieldCheck,
    title: "Genuine UV Protection",
    description: "All sunglass lenses are tested and rated UV400 — no compromises.",
  },
  {
    icon: Truck,
    title: "Nationwide Delivery",
    description: "Cash on delivery available in all 64 districts, with express options in Dhaka.",
  },
  {
    icon: Headset,
    title: "7-Day Easy Returns",
    description: "Not the right fit? Exchange or return within 7 days, no questions asked.",
  },
];

export function TrustSection() {
  return (
    <section className="container-content py-16 lg:py-24">
      <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
        {items.map(({ icon: Icon, title, description }) => (
          <div key={title} className="flex flex-col items-start gap-3">
            <div className="lens-ring flex h-12 w-12 items-center justify-center rounded-full bg-copper-50">
              <Icon size={20} className="text-copper-600" />
            </div>
            <h3 className="text-sm font-semibold text-ink">{title}</h3>
            <p className="text-sm leading-relaxed text-charcoal/65">{description}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
