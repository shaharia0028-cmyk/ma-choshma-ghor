import { PolicyLayout } from "@/components/layout/PolicyLayout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Shipping Policy" };

export default function ShippingPolicyPage() {
  return (
    <PolicyLayout title="Shipping Policy" updated="1 July 2024">
      <p>We deliver to all 64 districts of Bangladesh. Here is everything you need to know about our shipping process.</p>

      <h2>1. Delivery Timeframes</h2>
      <ul>
        <li><strong>Dhaka City:</strong> 1–2 business days</li>
        <li><strong>Outside Dhaka (major cities):</strong> 2–4 business days</li>
        <li><strong>Remote districts:</strong> 4–6 business days</li>
        <li><strong>Custom prescription orders:</strong> add 1–2 business days for lens production</li>
      </ul>

      <h2>2. Shipping Charges</h2>
      <ul>
        <li>Orders above ৳3,000: <strong>Free delivery</strong> nationwide</li>
        <li>Orders below ৳3,000: Flat ৳120 delivery fee</li>
      </ul>

      <h2>3. Order Processing</h2>
      <p>Orders placed before 2 PM (Bangladesh Standard Time) on a business day are processed the same day. Orders placed after 2 PM or on public holidays are processed the next business day.</p>

      <h2>4. Cash on Delivery</h2>
      <p>COD is available across all districts. Please have the exact amount ready for the delivery agent. Failed delivery attempts due to unavailability may result in rescheduling fees.</p>

      <h2>5. Tracking</h2>
      <p>A tracking link is sent via SMS and email once your order ships. You can also track from your account dashboard under Order History.</p>

      <h2>6. Damaged or Lost Shipments</h2>
      <p>If your parcel arrives damaged or does not arrive within the estimated window, please contact us within 48 hours of the expected delivery date at support@machoshmaghor.com with your order number.</p>
    </PolicyLayout>
  );
}
