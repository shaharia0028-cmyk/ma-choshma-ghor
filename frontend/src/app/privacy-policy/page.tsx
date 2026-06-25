import { PolicyLayout } from "@/components/layout/PolicyLayout";
import type { Metadata } from "next";

export const metadata: Metadata = { title: "Privacy Policy" };

export default function PrivacyPolicyPage() {
  return (
    <PolicyLayout title="Privacy Policy" updated="1 July 2024">
      <p>Ma Choshma Ghor ("we", "our", "us") is committed to protecting your personal information. This policy explains what data we collect, why we collect it, and how we keep it safe.</p>

      <h2>1. Information We Collect</h2>
      <ul>
        <li>Account data: name, email address, phone number, and password (stored hashed).</li>
        <li>Order data: delivery addresses, product selections, payment method chosen.</li>
        <li>Prescription data: optical power details you submit for custom lens orders.</li>
        <li>Usage data: pages visited, products viewed, device type, and browser, collected via analytics tools.</li>
      </ul>

      <h2>2. How We Use Your Data</h2>
      <ul>
        <li>To process and deliver your orders.</li>
        <li>To send order confirmations, shipping updates, and support responses.</li>
        <li>To improve our product catalogue and website experience.</li>
        <li>To send promotional emails (only with your consent; unsubscribe anytime).</li>
      </ul>

      <h2>3. Data Sharing</h2>
      <p>We share data only with service providers necessary to fulfil your order: payment gateways (SSLCommerz, bKash, Nagad), delivery partners, and our cloud infrastructure provider. We do not sell your data to third parties.</p>

      <h2>4. Data Security</h2>
      <p>We use industry-standard TLS encryption for all data in transit, bcrypt hashing for passwords, and role-based access controls for internal systems. Prescription data is stored with additional encryption at rest.</p>

      <h2>5. Your Rights</h2>
      <p>You may request access to, correction of, or deletion of your personal data at any time by emailing support@machoshmaghor.com. We will respond within 7 business days.</p>

      <h2>6. Cookies</h2>
      <p>We use essential cookies (session, cart state) and optional analytics cookies. You can disable optional cookies in your browser settings without affecting core site functionality.</p>

      <h2>7. Contact</h2>
      <p>For any privacy-related queries, contact us at support@machoshmaghor.com.</p>
    </PolicyLayout>
  );
}
