"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { z } from "zod";
import { Button } from "@/components/ui/Button";

const schema = z.object({
  current: z.string().min(1, "Enter your current password"),
  password: z.string().min(8, "Use at least 8 characters"),
  confirm: z.string(),
}).refine((d) => d.password === d.confirm, { message: "Passwords do not match", path: ["confirm"] });

type FormValues = z.infer<typeof schema>;

export default function ChangePasswordPage() {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<FormValues>({ resolver: zodResolver(schema) });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 700));
    toast.success("Password updated successfully");
    reset();
  };

  return (
    <div className="rounded-xl border border-ink/10 bg-white p-6 max-w-md">
      <h2 className="text-base font-semibold text-ink">Change Password</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4">
        {[
          { id: "current", label: "Current Password" },
          { id: "password", label: "New Password" },
          { id: "confirm", label: "Confirm New Password" },
        ].map(({ id, label }) => (
          <div key={id}>
            <label className="mb-1.5 block text-xs font-medium text-charcoal/70">{label}</label>
            <input type="password" {...register(id as keyof FormValues)}
              className="h-11 w-full rounded border border-ink/15 bg-paper px-3 text-sm outline-none focus:border-copper-500" />
            {errors[id as keyof FormValues] && <p className="mt-1 text-xs text-red-600">{errors[id as keyof FormValues]?.message as string}</p>}
          </div>
        ))}
        <Button type="submit" loading={isSubmitting}>Update Password</Button>
      </form>
    </div>
  );
}
