"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useState } from "react";
import toast from "react-hot-toast";
import { forgotPasswordSchema, ForgotPasswordInput } from "@/lib/validations";
import { Button } from "@/components/ui/Button";

export default function ForgotPasswordPage() {
  const [sent, setSent] = useState(false);
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<ForgotPasswordInput>({ resolver: zodResolver(forgotPasswordSchema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
    toast.success("Reset link sent — check your email");
  };

  if (sent) {
    return (
      <div className="text-center">
        <p className="text-3xl">📨</p>
        <h1 className="mt-3 font-display text-xl font-semibold text-ink">Check your inbox</h1>
        <p className="mt-2 text-sm text-charcoal/60">We sent a password reset link to your email address. It expires in 30 minutes.</p>
        <Link href="/login" className="mt-5 block text-sm font-medium text-copper-600 hover:underline">Back to sign in</Link>
      </div>
    );
  }

  return (
    <>
      <h1 className="font-display text-2xl font-semibold text-ink">Reset password</h1>
      <p className="mt-1 text-sm text-charcoal/60">Enter your email and we will send a reset link</p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-charcoal/70">Email Address</label>
          <input id="email" type="email" {...register("email")}
            className="h-11 w-full rounded border border-ink/15 bg-paper px-3 text-sm outline-none focus:border-copper-500" />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>
        <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>Send Reset Link</Button>
      </form>
      <p className="mt-5 text-center text-sm text-charcoal/60">
        <Link href="/login" className="text-copper-600 hover:underline">Back to sign in</Link>
      </p>
    </>
  );
}
