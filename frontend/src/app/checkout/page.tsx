"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { CheckCircle } from "lucide-react";
import { checkoutSchema, CheckoutInput } from "@/lib/validations";
import { useCart } from "@/context/CartContext";
import { products as catalogue } from "@/data/mock";
import { formatBDT } from "@/lib/utils";
import { Button } from "@/components/ui/Button";

const paymentMethods = [
  { value: "sslcommerz", label: "SSLCommerz", desc: "Visa / MasterCard / DBBL Nexus" },
  { value: "bkash", label: "bKash", desc: "Mobile banking" },
  { value: "nagad", label: "Nagad", desc: "Mobile banking" },
  { value: "cod", label: "Cash on Delivery", desc: "Pay when your order arrives" },
] as const;

export default function CheckoutPage() {
  const { lines, subtotal, clearCart } = useCart();
  const router = useRouter();
  const [coupon, setCoupon] = useState("");
  const [discount, setDiscount] = useState(0);
  const shipping = subtotal >= 3000 ? 0 : 120;
  const total = subtotal - discount + shipping;

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutInput>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: { paymentMethod: "cod" },
  });

  const selectedPayment = watch("paymentMethod");

  const applyCoupon = () => {
    if (coupon.toUpperCase() === "FIRST200") {
      setDiscount(200);
      toast.success("Coupon applied — ৳200 off!");
    } else {
      toast.error("Invalid coupon code");
    }
  };

  const onSubmit = async (data: CheckoutInput) => {
    await new Promise((r) => setTimeout(r, 1200));
    clearCart();
    toast.success("Order placed successfully! Check your email for confirmation.");
    router.push("/account/orders");
  };

  if (lines.length === 0) {
    router.push("/cart");
    return null;
  }

  return (
    <div className="container-content py-10 lg:py-14">
      <h1 className="font-display text-2xl font-semibold text-ink">Checkout</h1>

      <form onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">

          {/* LEFT: Delivery + Payment */}
          <div className="space-y-8">
            {/* Delivery */}
            <section className="rounded-xl border border-ink/10 bg-white p-6">
              <h2 className="text-base font-semibold text-ink">Delivery Address</h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                {[
                  { id: "fullName", label: "Full Name", span: 1 },
                  { id: "phone", label: "Phone Number", span: 1 },
                  { id: "email", label: "Email Address", span: 2 },
                  { id: "line1", label: "Street Address", span: 2 },
                  { id: "city", label: "City / District", span: 1 },
                  { id: "postalCode", label: "Postal Code", span: 1 },
                ].map(({ id, label, span }) => (
                  <div key={id} className={span === 2 ? "sm:col-span-2" : ""}>
                    <label htmlFor={id} className="mb-1.5 block text-xs font-medium text-charcoal/70">
                      {label}
                    </label>
                    <input
                      id={id}
                      {...register(id as keyof CheckoutInput)}
                      className="h-11 w-full rounded border border-ink/15 bg-paper px-3 text-sm outline-none focus:border-copper-500"
                    />
                    {errors[id as keyof CheckoutInput] && (
                      <p className="mt-1 text-xs text-red-600">
                        {errors[id as keyof CheckoutInput]?.message as string}
                      </p>
                    )}
                  </div>
                ))}
                <div className="sm:col-span-2">
                  <label htmlFor="notes" className="mb-1.5 block text-xs font-medium text-charcoal/70">
                    Order Notes (optional)
                  </label>
                  <textarea
                    id="notes"
                    rows={2}
                    {...register("notes")}
                    className="w-full rounded border border-ink/15 bg-paper px-3 py-2.5 text-sm outline-none focus:border-copper-500"
                    placeholder="Any special instructions for delivery"
                  />
                </div>
              </div>
            </section>

            {/* Payment */}
            <section className="rounded-xl border border-ink/10 bg-white p-6">
              <h2 className="text-base font-semibold text-ink">Payment Method</h2>
              <div className="mt-4 grid gap-3 sm:grid-cols-2">
                {paymentMethods.map((m) => (
                  <label
                    key={m.value}
                    className={`flex cursor-pointer items-start gap-3 rounded-lg border-2 p-4 transition-colors ${
                      selectedPayment === m.value
                        ? "border-copper-500 bg-copper-50"
                        : "border-ink/10 hover:border-ink/25"
                    }`}
                  >
                    <input
                      type="radio"
                      value={m.value}
                      {...register("paymentMethod")}
                      className="mt-0.5 accent-copper-500"
                    />
                    <span>
                      <span className="block text-sm font-medium text-ink">{m.label}</span>
                      <span className="text-xs text-charcoal/55">{m.desc}</span>
                    </span>
                  </label>
                ))}
              </div>
              {selectedPayment !== "cod" && (
                <p className="mt-4 rounded-lg bg-copper-50 p-3 text-xs text-charcoal/70">
                  After placing your order, you will be redirected to the{" "}
                  {paymentMethods.find((m) => m.value === selectedPayment)?.label} payment gateway to complete payment securely.
                </p>
              )}
            </section>
          </div>

          {/* RIGHT: Order Summary */}
          <div className="h-fit rounded-xl border border-ink/10 bg-white p-6">
            <h2 className="text-base font-semibold text-ink">Order Summary</h2>

            <ul className="mt-4 space-y-3">
              {lines.map((line) => {
                const product = catalogue.find((p) => p.id === line.productId);
                if (!product) return null;
                return (
                  <li key={`${line.productId}-${line.variantId}`} className="flex justify-between text-sm">
                    <span className="text-charcoal/75">
                      {product.name} × {line.quantity}
                    </span>
                    <span className="font-medium text-ink">
                      {formatBDT(product.price * line.quantity)}
                    </span>
                  </li>
                );
              })}
            </ul>

            {/* Coupon */}
            <div className="mt-5 flex gap-2">
              <input
                value={coupon}
                onChange={(e) => setCoupon(e.target.value)}
                placeholder="Coupon code"
                className="h-10 flex-1 rounded border border-ink/15 px-3 text-sm outline-none focus:border-copper-500"
              />
              <Button type="button" variant="outline" size="sm" onClick={applyCoupon}>
                Apply
              </Button>
            </div>

            <dl className="mt-5 space-y-2.5 border-t border-ink/10 pt-4 text-sm">
              <div className="flex justify-between">
                <dt className="text-charcoal/65">Subtotal</dt>
                <dd>{formatBDT(subtotal)}</dd>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-pine-600">
                  <dt>Discount</dt>
                  <dd>−{formatBDT(discount)}</dd>
                </div>
              )}
              <div className="flex justify-between">
                <dt className="text-charcoal/65">Shipping</dt>
                <dd>{shipping === 0 ? <span className="text-pine-600">Free</span> : formatBDT(shipping)}</dd>
              </div>
              <div className="flex justify-between border-t border-ink/10 pt-3 text-base font-semibold">
                <dt>Total (BDT)</dt>
                <dd>{formatBDT(total)}</dd>
              </div>
            </dl>

            <Button type="submit" size="lg" className="mt-5 w-full" loading={isSubmitting}>
              Place Order
            </Button>

            <div className="mt-4 flex items-center gap-2 text-xs text-charcoal/50">
              <CheckCircle size={13} className="text-pine-600" />
              Secure 256-bit SSL encrypted checkout
            </div>
          </div>
        </div>
      </form>
    </div>
  );
}
