"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { registerSchema, RegisterInput } from "@/lib/validations";
import { useAuth } from "@/context/AuthContext";
import { Button } from "@/components/ui/Button";

export default function RegisterPage() {
  const router = useRouter();
  const { register: authRegister } = useAuth();
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterInput>({ resolver: zodResolver(registerSchema) });

  const onSubmit = async (data: RegisterInput) => {
    try {
      await authRegister({ fullName: data.fullName, email: data.email, phone: data.phone, password: data.password });
      toast.success("Account created! Welcome to Ma Choshma Ghor.");
      router.push("/account/profile");
    } catch (err: any) {
      toast.error(err?.message ?? "Registration failed. Please try again.");
    }
  };

  const fields = [
    { id: "fullName", label: "Full Name", type: "text" },
    { id: "email", label: "Email Address", type: "email" },
    { id: "phone", label: "Phone Number", type: "tel", placeholder: "01XXXXXXXXX" },
    { id: "password", label: "Password", type: "password" },
    { id: "confirmPassword", label: "Confirm Password", type: "password" },
  ] as const;

  return (
    <>
      <h1 className="font-display text-2xl font-semibold text-ink">Create account</h1>
      <p className="mt-1 text-sm text-charcoal/60">Join Ma Choshma Ghor for a better eyewear experience</p>

      <form onSubmit={handleSubmit(onSubmit)} noValidate className="mt-6 space-y-4">
        {fields.map(({ id, label, type, placeholder }: any) => (
          <div key={id}>
            <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-charcoal/70">{label}</label>
            <input id={id} type={type} placeholder={placeholder} {...register(id)}
              className="h-11 w-full rounded border border-ink/15 bg-paper px-3 text-sm outline-none focus:border-copper-500" />
            {errors[id as keyof RegisterInput] && (
              <p className="mt-1 text-xs text-red-600">{errors[id as keyof RegisterInput]?.message as string}</p>
            )}
          </div>
        ))}

        <label className="flex items-start gap-2.5 text-sm text-charcoal/70">
          <input type="checkbox" {...register("agreeToTerms")} className="mt-0.5 h-4 w-4 accent-copper-500" />
          <span>
            I agree to the{" "}
            <Link href="/terms-conditions" className="text-copper-600 hover:underline">Terms & Conditions</Link>{" "}
            and{" "}
            <Link href="/privacy-policy" className="text-copper-600 hover:underline">Privacy Policy</Link>
          </span>
        </label>
        {errors.agreeToTerms && <p className="text-xs text-red-600">{errors.agreeToTerms.message}</p>}

        <Button type="submit" size="lg" className="w-full" loading={isSubmitting}>Create Account</Button>
      </form>

      <p className="mt-6 text-center text-sm text-charcoal/60">
        Already have an account?{" "}
        <Link href="/login" className="font-medium text-copper-600 hover:underline">Sign in</Link>
      </p>
    </>
  );
}
