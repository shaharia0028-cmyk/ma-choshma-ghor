import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Blog", description: "Eye care tips, style guides, and eyewear news from Ma Choshma Ghor." };

const posts = [
  { slug: "how-to-read-your-prescription", title: "How to Read Your Eye Prescription", excerpt: "Understanding SPH, CYL, AXIS, and ADD — a plain-English guide for first-time glasses wearers.", category: "Eye Care", date: "12 June 2024", image: "photo-1633621641958-aa0bb471a5dd" },
  { slug: "best-sunglasses-for-bangladesh", title: "Best Sunglasses for Bangladesh's Climate", excerpt: "High UV, high humidity, and sudden rain — here is what to look for in a sunglass lens for local conditions.", category: "Style Guide", date: "5 June 2024", image: "photo-1572635196237-14b3f281503f" },
  { slug: "contact-lens-hygiene-tips", title: "10 Contact Lens Hygiene Rules Everyone Forgets", excerpt: "Eye infections are almost always preventable. A quick refresher on the habits that matter most.", category: "Eye Care", date: "28 May 2024", image: "photo-1574258495973-f010dfbb5371" },
  { slug: "frame-shapes-face-guide", title: "Which Frame Shape Suits Your Face?", excerpt: "Round, square, oval, heart — a visual guide to matching eyeglass frames to your face shape.", category: "Style Guide", date: "20 May 2024", image: "photo-1511499767150-a48a237f0083" },
];

export default function BlogPage() {
  return (
    <div className="container-content py-14 lg:py-20">
      <span className="eyebrow">The MCG Journal</span>
      <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Eye Care & Style</h1>

      <div className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-2">
        {posts.map((post) => (
          <Link key={post.slug} href={`/blog/${post.slug}`} className="group flex flex-col overflow-hidden rounded-xl border border-ink/8 bg-white hover:shadow-lift transition-shadow">
            <div className="relative aspect-[16/9] overflow-hidden">
              <Image
                src={`https://images.unsplash.com/${post.image}?auto=format&fit=crop&w=700&q=75`}
                alt={post.title} fill sizes="(max-width:768px) 100vw, 50vw"
                className="object-cover transition-transform duration-500 group-hover:scale-105"
              />
            </div>
            <div className="flex flex-1 flex-col p-6">
              <span className="eyebrow text-copper-600">{post.category}</span>
              <h2 className="mt-2 font-display text-base font-semibold text-ink group-hover:text-copper-600">{post.title}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-charcoal/65">{post.excerpt}</p>
              <p className="mt-4 text-xs text-charcoal/40">{post.date}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
