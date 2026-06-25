import Link from "next/link";
import Image from "next/image";
import { ArrowLeft } from "lucide-react";

const posts: Record<string, { title: string; date: string; category: string; image: string; body: string }> = {
  "how-to-read-your-prescription": {
    title: "How to Read Your Eye Prescription",
    date: "12 June 2024",
    category: "Eye Care",
    image: "photo-1633621641958-aa0bb471a5dd",
    body: `Your eye prescription can look like a string of symbols and numbers — SPH, CYL, AXIS, ADD — and it can be confusing the first time you see it. Here is a plain-English breakdown.

**SPH (Sphere)** — This number indicates the overall power of the lens needed. A minus sign means you are short-sighted (myopia); a plus sign means you are long-sighted (hyperopia). The further from zero, the stronger the prescription.

**CYL (Cylinder)** — This corrects astigmatism, an irregularity in the curvature of your eye. Not everyone has a CYL value; if it is blank or zero, your eyes have no significant astigmatism.

**AXIS** — Only present if you have a CYL value. It indicates the angle (in degrees, 1–180) at which the cylindrical correction should be placed. It has no unit — it is purely directional.

**ADD** — Found in reading glasses and progressive lens prescriptions. It represents additional magnifying power for near vision, always a positive number.

**PD (Pupillary Distance)** — The distance between the centres of your pupils. Essential for positioning lenses correctly in the frame. Your optometrist may give a single number (binocular PD) or two numbers (monocular PD for each eye).

If you are still unsure about your prescription, our optometrists are available via live chat during business hours to help you interpret it before placing your order.`,
  },
  "best-sunglasses-for-bangladesh": {
    title: "Best Sunglasses for Bangladesh's Climate",
    date: "5 June 2024",
    category: "Style Guide",
    image: "photo-1572635196237-14b3f281503f",
    body: `Bangladesh sits close to the Tropic of Cancer, which means UV levels are consistently high across the year — peaking in March through September. Add frequent humidity and the occasional monsoon shower, and your sunglasses need to work harder than in most climates.

**Polarized lenses are non-negotiable.** Glare from wet roads and flooded streets is intense after rain. Polarized lenses cut horizontal glare almost entirely, reducing eye strain during driving and outdoor activities.

**UV400 is the baseline.** Any lens claiming UV protection should be rated UV400, meaning it blocks wavelengths up to 400 nm — covering both UVA and UVB. Cheaper lenses often darken the tint without adding any real UV protection, which is actually worse than no sunglasses (your pupil dilates behind the dark lens, letting in more UV).

**Frame material matters in humidity.** Acetate frames can warp slightly in extreme heat. Metal frames with spring hinges hold their shape better. If you are outdoors frequently, a lightweight TR90 or nylon frame is the most durable option.

**Wraparound coverage.** For anything involving water — fishing, cycling, beach trips — a slight wraparound or shield frame prevents light from entering at the sides.

All sunglasses at Ma Choshma Ghor are UV400 rated and tested before dispatch.`,
  },
};

export default function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = posts[params.slug];

  if (!post) {
    return (
      <div className="container-content py-20 text-center">
        <p className="text-lg font-medium text-ink">Post not found.</p>
        <Link href="/blog" className="mt-3 inline-block text-sm text-copper-600 hover:underline">Back to Blog</Link>
      </div>
    );
  }

  return (
    <article className="container-content py-14 lg:py-20">
      <Link href="/blog" className="flex items-center gap-1.5 text-xs text-charcoal/55 hover:text-ink">
        <ArrowLeft size={13} /> Back to Blog
      </Link>

      <div className="mt-8 max-w-2xl">
        <span className="eyebrow text-copper-600">{post.category}</span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">{post.title}</h1>
        <p className="mt-2 text-xs text-charcoal/45">{post.date}</p>
      </div>

      <div className="relative mt-8 aspect-[16/7] w-full overflow-hidden rounded-xl">
        <Image
          src={`https://images.unsplash.com/${post.image}?auto=format&fit=crop&w=1200&q=80`}
          alt={post.title} fill priority sizes="100vw" className="object-cover"
        />
      </div>

      <div className="prose prose-sm mt-10 max-w-2xl text-charcoal/75 [&_strong]:text-ink [&_strong]:font-semibold [&_p]:leading-relaxed [&_p]:mb-5">
        {post.body.split("\n\n").map((para, i) => (
          <p key={i} dangerouslySetInnerHTML={{ __html: para.replace(/\*\*(.*?)\*\*/g, "<strong>$1</strong>") }} />
        ))}
      </div>
    </article>
  );
}
