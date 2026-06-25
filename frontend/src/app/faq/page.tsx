"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Metadata } from "next";

const faqs = [
  {
    section: "Orders & Delivery",
    items: [
      { q: "How long does delivery take?", a: "We deliver in 2–3 business days within Dhaka and 4–6 business days for other districts." },
      { q: "Do you offer Cash on Delivery?", a: "Yes — COD is available in all 64 districts of Bangladesh. The delivery agent will collect payment when your order arrives." },
      { q: "Can I track my order?", a: "Yes. Once your order ships, you will receive an SMS with a tracking link. You can also track from your account dashboard under Order History." },
      { q: "What is the minimum order for free shipping?", a: "Orders above ৳3,000 qualify for free delivery nationwide. Orders below that carry a flat ৳120 shipping fee." },
    ],
  },
  {
    section: "Prescription & Power Glasses",
    items: [
      { q: "How do I submit my prescription?", a: "During checkout, you can upload a photo of your prescription or type in your power details. Our optometrist reviews every order before it ships." },
      { q: "Do you offer progressive lenses?", a: "Yes. We offer single-vision, bifocal, and progressive lenses. Select your lens type during the checkout process." },
      { q: "Can I get blue-light filtering on my power glasses?", a: "Absolutely — blue-light coating is available as an add-on for any power glass frame." },
    ],
  },
  {
    section: "Returns & Exchange",
    items: [
      { q: "What is your return policy?", a: "You can return or exchange any product within 7 days of delivery, provided it is unused and in original packaging. Contact us to initiate a return." },
      { q: "Are prescription glasses refundable?", a: "Custom prescription glasses are exchangeable if there is a manufacturing error or power mismatch. We will re-make them at no extra cost." },
      { q: "How do I return a product?", a: "Email support@machoshmaghor.com with your order number and reason. We will arrange a courier pickup or guide you through the return process." },
    ],
  },
  {
    section: "Payments",
    items: [
      { q: "Which payment methods do you accept?", a: "We accept SSLCommerz (Visa, MasterCard, DBBL Nexus), bKash, Nagad, and Cash on Delivery." },
      { q: "Is online payment secure?", a: "Yes. All online payments are processed through PCI-DSS compliant gateways. We never store your card details." },
    ],
  },
];

function AccordionItem({ q, a }: { q: string; a: string }) {
  const [open, setOpen] = useState(false);
  return (
    <div className="border-b border-ink/8">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center justify-between py-4 text-left text-sm font-medium text-ink"
        aria-expanded={open}
      >
        {q}
        <ChevronDown size={16} className={cn("shrink-0 text-charcoal/40 transition-transform", open && "rotate-180")} />
      </button>
      {open && <p className="pb-5 text-sm leading-relaxed text-charcoal/70">{a}</p>}
    </div>
  );
}

export default function FAQPage() {
  return (
    <div className="container-content py-14 lg:py-20">
      <div className="max-w-xl">
        <span className="eyebrow">Help Centre</span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Frequently Asked Questions</h1>
      </div>

      <div className="mt-12 max-w-2xl space-y-10">
        {faqs.map(({ section, items }) => (
          <div key={section}>
            <h2 className="text-xs font-semibold uppercase tracking-wide text-charcoal/45 mb-1">{section}</h2>
            <div className="rounded-xl border border-ink/10 bg-white px-5">
              {items.map(({ q, a }) => <AccordionItem key={q} q={q} a={a} />)}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
