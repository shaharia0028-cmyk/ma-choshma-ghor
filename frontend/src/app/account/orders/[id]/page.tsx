import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { formatBDT } from "@/lib/utils";

const steps = ["Order Placed", "Confirmed", "Processing", "Shipped", "Delivered"];

export default function OrderDetailPage({ params }: { params: { id: string } }) {
  const currentStep = 2;

  return (
    <div className="rounded-xl border border-ink/10 bg-white p-6">
      <Link href="/account/orders" className="flex items-center gap-1.5 text-xs text-charcoal/55 hover:text-ink">
        <ArrowLeft size={13} /> Back to Orders
      </Link>

      <div className="mt-5 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-base font-semibold text-ink">Order MCG-20001</h2>
          <p className="text-xs text-charcoal/50">Placed on 10 June 2024</p>
        </div>
        <span className="rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700">Processing</span>
      </div>

      {/* Tracking timeline */}
      <div className="mt-8">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-charcoal/45">Tracking</h3>
        <div className="mt-4 flex items-center">
          {steps.map((step, i) => (
            <div key={step} className="flex flex-1 items-center">
              <div className="flex flex-col items-center">
                <div className={`h-7 w-7 rounded-full border-2 flex items-center justify-center text-xs font-bold
                  ${i <= currentStep ? "border-copper-500 bg-copper-500 text-white" : "border-ink/15 text-charcoal/30"}`}>
                  {i < currentStep ? "✓" : i + 1}
                </div>
                <p className={`mt-1.5 text-center text-[10px] leading-tight ${i <= currentStep ? "text-ink" : "text-charcoal/35"}`}>
                  {step}
                </p>
              </div>
              {i < steps.length - 1 && (
                <div className={`mx-1 h-px flex-1 ${i < currentStep ? "bg-copper-500" : "bg-ink/12"}`} />
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-6 sm:grid-cols-2">
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-charcoal/45">Delivery Address</h3>
          <p className="mt-2 text-sm text-charcoal/75 leading-relaxed">Rahim Ahmed<br />House 12, Road 5, Dhanmondi<br />Dhaka 1209<br />01711000000</p>
        </div>
        <div>
          <h3 className="text-xs font-semibold uppercase tracking-wide text-charcoal/45">Payment</h3>
          <p className="mt-2 text-sm text-charcoal/75">Cash on Delivery</p>
        </div>
      </div>

      <div className="mt-6 border-t border-ink/10 pt-5">
        <h3 className="text-xs font-semibold uppercase tracking-wide text-charcoal/45">Items</h3>
        <div className="mt-3 flex items-center gap-3">
          <img
            src="https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=80&q=60"
            alt="Aviator Classic"
            className="h-16 w-16 rounded-lg object-cover"
          />
          <div>
            <p className="text-sm font-medium text-ink">Aviator Classic</p>
            <p className="text-xs text-charcoal/55">Gold / Green Lens · Qty 1</p>
            <p className="mt-0.5 text-sm font-semibold">{formatBDT(2890)}</p>
          </div>
        </div>
        <dl className="mt-5 space-y-2 text-sm border-t border-ink/10 pt-4">
          <div className="flex justify-between">
            <dt className="text-charcoal/60">Subtotal</dt><dd>{formatBDT(2890)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-charcoal/60">Shipping</dt><dd className="text-pine-600">Free</dd>
          </div>
          <div className="flex justify-between font-semibold text-base">
            <dt>Total</dt><dd>{formatBDT(2890)}</dd>
          </div>
        </dl>
      </div>
    </div>
  );
}
