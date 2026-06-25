import { PolicyLayout } from "@/components/layout/PolicyLayout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Terms & Conditions" };

export default function TermsPage() {
  return (
    <PolicyLayout title="Terms & Conditions" updated="1 July 2024">
      <p>By accessing or placing an order on machoshmaghor.com you agree to the following terms. Please read them carefully.</p>

      <h2>1. Eligibility</h2>
      <p>You must be at least 18 years old or using the site under parental supervision. By creating an account you confirm this.</p>

      <h2>2. Products & Pricing</h2>
      <ul>
        <li>All prices are listed in Bangladeshi Taka (BDT) and include VAT where applicable.</li>
        <li>We reserve the right to change prices at any time without notice; however, the price at the time of your order is fixed.</li>
        <li>Product images are representative. Minor colour variations due to screen calibration may occur.</li>
      </ul>

      <h2>3. Orders</h2>
      <p>An order confirmation email constitutes acceptance of your order. We reserve the right to cancel orders due to stock errors, pricing errors, or suspected fraudulent activity, with a full refund issued promptly.</p>

      <h2>4. Prescription Orders</h2>
      <p>You are responsible for providing an accurate, valid prescription. We are not liable for incorrect prescriptions submitted by the customer. Our optometrists perform a secondary check as a courtesy but cannot substitute for a professional eye examination.</p>

      <h2>5. Payment</h2>
      <p>Payments are processed through certified, PCI-DSS compliant third-party gateways. We do not store card details. Cash on Delivery orders must be paid in full to the delivery agent at the time of receipt.</p>

      <h2>6. Intellectual Property</h2>
      <p>All content on this site — including logos, product images, and copy — is owned by or licensed to Ma Choshma Ghor. Unauthorised reproduction is prohibited.</p>

      <h2>7. Limitation of Liability</h2>
      <p>Our liability is limited to the value of your order. We are not liable for indirect, incidental, or consequential damages arising from the use of our products or site.</p>

      <h2>8. Governing Law</h2>
      <p>These terms are governed by the laws of Bangladesh. Any disputes shall be resolved under the jurisdiction of Dhaka courts.</p>
    </PolicyLayout>
  );
}
