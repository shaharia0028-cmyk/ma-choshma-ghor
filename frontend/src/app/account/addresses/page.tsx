"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import toast from "react-hot-toast";
import { Plus, MapPin, Edit2, Trash2 } from "lucide-react";
import { addressSchema, AddressInput } from "@/lib/validations";
import { Button } from "@/components/ui/Button";

const mockAddresses = [
  { id: "a1", label: "Home", fullName: "Rahim Ahmed", phone: "01711000000", line1: "House 12, Road 5, Dhanmondi", city: "Dhaka", postalCode: "1209", isDefault: true },
];

export default function AddressesPage() {
  const [addresses, setAddresses] = useState(mockAddresses);
  const [showForm, setShowForm] = useState(false);
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } =
    useForm<AddressInput>({ resolver: zodResolver(addressSchema) });

  const onSubmit = async (data: AddressInput) => {
    await new Promise((r) => setTimeout(r, 500));
    setAddresses((prev) => [...prev, { ...data, id: `a${Date.now()}`, isDefault: data.isDefault ?? false }]);
    toast.success("Address saved");
    reset();
    setShowForm(false);
  };

  return (
    <div>
      <div className="grid gap-4 sm:grid-cols-2">
        {addresses.map((addr) => (
          <div key={addr.id} className="rounded-xl border border-ink/10 bg-white p-5">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-2">
                <MapPin size={14} className="text-copper-600" />
                <span className="text-sm font-semibold text-ink">{addr.label}</span>
                {addr.isDefault && <span className="rounded-full bg-copper-50 px-2 py-0.5 text-[10px] font-semibold text-copper-700">Default</span>}
              </div>
              <div className="flex gap-2">
                <button aria-label="Edit" className="text-charcoal/40 hover:text-ink"><Edit2 size={14} /></button>
                <button onClick={() => setAddresses((p) => p.filter((a) => a.id !== addr.id))} aria-label="Delete" className="text-charcoal/40 hover:text-red-500"><Trash2 size={14} /></button>
              </div>
            </div>
            <p className="mt-2.5 text-sm text-charcoal/70 leading-relaxed">
              {addr.fullName}<br />{addr.line1}<br />{addr.city} {addr.postalCode}<br />{addr.phone}
            </p>
          </div>
        ))}

        <button onClick={() => setShowForm(true)}
          className="flex flex-col items-center justify-center gap-2 rounded-xl border-2 border-dashed border-ink/15 p-10 text-charcoal/40 hover:border-copper-400 hover:text-copper-600">
          <Plus size={22} /><span className="text-sm font-medium">Add Address</span>
        </button>
      </div>

      {showForm && (
        <div className="mt-8 rounded-xl border border-ink/10 bg-white p-6">
          <h2 className="text-base font-semibold text-ink">New Address</h2>
          <form onSubmit={handleSubmit(onSubmit)} className="mt-4 grid gap-4 sm:grid-cols-2">
            {[
              { id: "label", label: "Label (e.g. Home)", span: 1 },
              { id: "fullName", label: "Recipient Name", span: 1 },
              { id: "phone", label: "Phone", span: 1 },
              { id: "line1", label: "Street Address", span: 2 },
              { id: "city", label: "City", span: 1 },
              { id: "postalCode", label: "Postal Code", span: 1 },
            ].map(({ id, label, span }) => (
              <div key={id} className={span === 2 ? "sm:col-span-2" : ""}>
                <label className="mb-1.5 block text-xs font-medium text-charcoal/70">{label}</label>
                <input {...register(id as keyof AddressInput)}
                  className="h-11 w-full rounded border border-ink/15 bg-paper px-3 text-sm outline-none focus:border-copper-500" />
                {errors[id as keyof AddressInput] && <p className="mt-1 text-xs text-red-600">{errors[id as keyof AddressInput]?.message as string}</p>}
              </div>
            ))}
            <div className="sm:col-span-2 flex gap-3">
              <Button type="submit" loading={isSubmitting}>Save Address</Button>
              <Button type="button" variant="ghost" onClick={() => setShowForm(false)}>Cancel</Button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
