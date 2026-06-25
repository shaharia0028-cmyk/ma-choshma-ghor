"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Phone, Mail, MapPin, Clock } from "lucide-react";
import { contactSchema, ContactInput } from "@/lib/validations";
import { Button } from "@/components/ui/Button";

export default function ContactPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<ContactInput>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800));
    toast.success("Message sent! We'll reply within 24 hours.");
    reset();
  };

  const info = [
    { icon: Phone, label: "Phone", value: "+880 1700-000000" },
    { icon: Mail, label: "Email", value: "support@machoshmaghor.com" },
    { icon: MapPin, label: "Address", value: "House 12, Road 5, Dhanmondi, Dhaka 1209" },
    { icon: Clock, label: "Hours", value: "Sat – Thu, 9 AM – 8 PM" },
  ];

  return (
    <div className="container-content py-14 lg:py-20">
      <div className="max-w-xl">
        <span className="eyebrow">Get in Touch</span>
        <h1 className="mt-3 font-display text-3xl font-semibold text-ink">Contact Us</h1>
        <p className="mt-3 text-sm text-charcoal/65">
          Have a question about an order, a prescription query, or just want to say hello? We are here.
        </p>
      </div>

      <div className="mt-12 grid gap-12 lg:grid-cols-2">
        <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
          {(["name", "email", "subject"] as const).map((id) => {
            const labels: Record<string, string> = { name: "Full Name", email: "Email Address", subject: "Subject" };
            const types: Record<string, string> = { email: "email" };
            return (
              <div key={id}>
                <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-charcoal/70">{labels[id]}</label>
                <input id={id} type={types[id] ?? "text"} {...register(id)}
                  className="h-11 w-full rounded border border-ink/15 bg-paper px-3 text-sm outline-none focus:border-copper-500" />
                {errors[id] && <p className="mt-1 text-xs text-red-600">{errors[id]?.message}</p>}
              </div>
            );
          })}
          <div>
            <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-charcoal/70">Message</label>
            <textarea id="message" rows={5} {...register("message")}
              className="w-full rounded border border-ink/15 bg-paper px-3 py-2.5 text-sm outline-none focus:border-copper-500" />
            {errors.message && <p className="mt-1 text-xs text-red-600">{errors.message.message}</p>}
          </div>
          <Button type="submit" size="lg" loading={isSubmitting}>Send Message</Button>
        </form>

        <div className="space-y-6 pt-2">
          {info.map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-copper-50">
                <Icon size={16} className="text-copper-600" />
              </div>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wide text-charcoal/45">{label}</p>
                <p className="mt-0.5 text-sm text-ink">{value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
