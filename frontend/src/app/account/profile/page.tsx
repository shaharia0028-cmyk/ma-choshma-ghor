"use client";

import { useForm } from "react-hook-form";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/Button";

export default function ProfilePage() {
  const { register, handleSubmit, formState: { isSubmitting } } = useForm({
    defaultValues: { fullName: "Rahim Ahmed", email: "rahim@email.com", phone: "01711000000" },
  });

  const onSubmit = async () => {
    await new Promise((r) => setTimeout(r, 600));
    toast.success("Profile updated");
  };

  return (
    <div className="rounded-xl border border-ink/10 bg-white p-6">
      <h2 className="text-base font-semibold text-ink">Personal Information</h2>
      <form onSubmit={handleSubmit(onSubmit)} className="mt-5 space-y-4 max-w-lg">
        {[
          { id: "fullName", label: "Full Name" },
          { id: "email", label: "Email Address", type: "email" },
          { id: "phone", label: "Phone Number", type: "tel" },
        ].map(({ id, label, type = "text" }) => (
          <div key={id}>
            <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-charcoal/70">{label}</label>
            <input id={id} type={type} {...register(id as any)}
              className="h-11 w-full rounded border border-ink/15 bg-paper px-3 text-sm outline-none focus:border-copper-500" />
          </div>
        ))}
        <Button type="submit" loading={isSubmitting}>Save Changes</Button>
      </form>
    </div>
  );
}
