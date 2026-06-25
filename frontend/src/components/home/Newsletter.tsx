"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { z } from "zod";
import { newsletterSchema } from "@/lib/validations";
import { Button } from "@/components/ui/Button";

type FormValues = z.infer<typeof newsletterSchema>;

export function Newsletter() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<FormValues>({ resolver: zodResolver(newsletterSchema) });

  const onSubmit = async (data: FormValues) => {
    await new Promise((r) => setTimeout(r, 600));
    toast.success("You're subscribed — welcome to Ma Choshma Ghor!");
    reset();
  };

  return (
    <section className="container-content py-16 lg:py-20">
      <div className="rounded-xl bg-copper-50 px-6 py-12 text-center sm:px-12">
        <h2 className="font-display text-2xl font-semibold text-ink sm:text-3xl">
          Get ৳200 off your first order
        </h2>
        <p className="mx-auto mt-2 max-w-md text-sm text-charcoal/70">
          Join our list for early access to new arrivals, styling tips, and exclusive
          discounts.
        </p>
        <form
          onSubmit={handleSubmit(onSubmit)}
          noValidate
          className="mx-auto mt-6 flex max-w-md flex-col gap-3 sm:flex-row"
        >
          <div className="flex-1 text-left">
            <input
              type="email"
              placeholder="Enter your email"
              {...register("email")}
              className="h-12 w-full rounded border border-ink/15 bg-white px-4 text-sm outline-none focus:border-copper-500"
            />
            {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
          </div>
          <Button type="submit" size="lg" loading={isSubmitting}>
            Subscribe
          </Button>
        </form>
      </div>
    </section>
  );
}
