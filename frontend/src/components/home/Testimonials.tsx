import { Rating } from "@/components/ui/Rating";

const testimonials = [
  {
    name: "Tasnia Rahman",
    location: "Dhaka",
    quote:
      "My progressive lenses came out exactly right on the first try. The fitting consultation over video call made all the difference.",
    rating: 5,
  },
  {
    name: "Imran Hossain",
    location: "Chattogram",
    quote:
      "Ordered the Aviator Classic — the polarized lenses are noticeably better than what I've used before. Delivery took just three days.",
    rating: 5,
  },
  {
    name: "Nusrat Jahan",
    location: "Sylhet",
    quote:
      "Switched to their monthly contact lenses after years of dry eyes elsewhere. Comfortable all day, and customer support actually responds.",
    rating: 4,
  },
];

export function Testimonials() {
  return (
    <section className="bg-ink py-16 text-paper lg:py-24">
      <div className="container-content">
        <span className="eyebrow text-copper-400">What Customers Say</span>
        <h2 className="mt-2 text-2xl font-semibold sm:text-3xl">Trusted across Bangladesh</h2>

        <div className="mt-10 grid gap-6 sm:grid-cols-3">
          {testimonials.map((t) => (
            <figure key={t.name} className="rounded-lg border border-paper/10 p-6">
              <Rating value={t.rating} size={14} />
              <blockquote className="mt-4 text-sm leading-relaxed text-paper/80">
                &ldquo;{t.quote}&rdquo;
              </blockquote>
              <figcaption className="mt-5 text-sm font-medium">
                {t.name}
                <span className="block text-xs font-normal text-paper/50">{t.location}</span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
