import { PolicyLayout } from "@/components/layout/PolicyLayout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Return & Exchange Policy" };

export default function ReturnPolicyPage() {
  return (
    <PolicyLayout title="Return & Exchange Policy" updated="1 July 2024">
      <p>We want you to love your eyewear. If something is not right, we will make it right.</p>

      <h2>1. Return Window</h2>
      <p>You may return or exchange most items within <strong>7 days</strong> of the delivery date, provided they are unused, in original condition, and include all original packaging and accessories.</p>

      <h2>2. How to Initiate a Return</h2>
      <ul>
        <li>Email support@machoshmaghor.com with your order number and reason for return.</li>
        <li>We will confirm eligibility within 1 business day.</li>
        <li>For approved returns, we will arrange a courier pickup at no cost to you.</li>
      </ul>

      <h2>3. Non-Returnable Items</h2>
      <ul>
        <li>Contact lenses that have been opened or removed from original blister packaging.</li>
        <li>Products with visible signs of use, scratches, or damage caused after delivery.</li>
        <li>Customised prescription lenses (eligible for exchange only — see Section 4).</li>
      </ul>

      <h2>4. Prescription Glasses Exchange</h2>
      <p>If your prescription glasses are not made to the power specified in your order, or if there is a manufacturing defect, we will re-make them at zero cost. You must contact us within 7 days of delivery and provide a copy of your prescription for verification.</p>

      <h2>5. Refunds</h2>
      <ul>
        <li>Approved refunds are processed within 5–7 business days of receiving the returned item.</li>
        <li>For COD orders, refunds are issued via bKash or bank transfer.</li>
        <li>For card/mobile-banking payments, refunds are credited back to the original payment method.</li>
      </ul>

      <h2>6. Contact</h2>
      <p>For all return and exchange queries, email support@machoshmaghor.com or call +880 1700-000000 (Sat–Thu, 9 AM–8 PM).</p>
    </PolicyLayout>
  );
}
