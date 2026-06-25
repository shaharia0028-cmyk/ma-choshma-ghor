"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { loginSchema, LoginInput } from "@/lib/validations";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

export default function LoginPage() {
  const router = useRouter();
  const { login } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginInput>({ resolver: zodResolver(loginSchema) });

  const onSubmit = async (data: LoginInput) => {
    try {
      await login(data.email, data.password);
      toast.success("Welcome back!");
      router.push("/account/profile");
    } catch (err: any) {
      toast.error(err?.message ?? "Invalid email or password");
    }
  };

  return (
    <>
      <h1 className="font-display text-2xl font-semibold text-ink">Sign in</h1>
      <p className="mt-1 text-sm text-charcoal/60">Welcome back to Ma Choshma Ghor</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        <div>
          <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-charcoal/70">Email Address</label>
          <input id="email" type="email" {...register("email")}
            className="h-11 w-full rounded border border-ink/15 bg-paper px-3 text-sm outline-none focus:border-copper-500" />
          {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email.message}</p>}
        </div>
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label htmlFor="password" className="text-xs font-medium text-charcoal/70">Password</label>
            <Link href="/forgot-password" className="text-xs text-copper-600 hover:underline">Forgot password?</Link>
          </div>
          <input id="password" type="password" {...register("password")}
            className="h-11 w-full rounded border border-ink/15 bg-paper px-3 text-sm outline-none focus:border-copper-500" />
          {errors.password && <p className="mt-1 text-xs text-red-600">{errors.password.message}</p>}
        </div>
        <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>Sign In</Button>
      </form>

      <p className="mt-6 text-center text-sm text-charcoal/60">
        New customer?{" "}
        <Link href="/register" className="font-medium text-copper-600 hover:underline">Create an account</Link>
      </p>
    </>
  );
}
