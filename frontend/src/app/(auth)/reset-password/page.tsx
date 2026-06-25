"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { resetPasswordSchema, ResetPasswordInput } from "@/lib/validations";
import { Button } from "@/components/ui/Button";

export default function ResetPasswordPage() {
  const router = useRouter();
  const { register, handleSubmit, formState: { errors, isSubmitting } } =
    useForm<ResetPasswordInput>({ resolver: zodResolver(resetPasswordSchema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Password updated successfully");
    router.push("/login");
  };

  return (
    <>
      <h1 className="font-display text-2xl font-semibold text-ink">New password</h1>
      <p className="mt-1 text-sm text-charcoal/60">Choose a strong password for your account</p>
      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        {[
          { id: "password", label: "New Password" },
          { id: "confirmPassword", label: "Confirm Password" },
        ].map(({ id, label }) => (
          <div key={id}>
            <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-charcoal/70">{label}</label>
            <input id={id} type="password" {...register(id as keyof ResetPasswordInput)}
              className="h-11 w-full rounded border border-ink/15 bg-paper px-3 text-sm outline-none focus:border-copper-500" />
            {errors[id as keyof ResetPasswordInput] && (
              <p className="mt-1 text-xs text-red-600">{errors[id as keyof ResetPasswordInput]?.message as string}</p>
            )}
          </div>
        ))}
        <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>Update Password</Button>
      </form>
    </>
  );
}
