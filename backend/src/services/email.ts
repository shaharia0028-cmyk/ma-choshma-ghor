import nodemailer from "nodemailer";
import { config } from "../config";

const transporter = nodemailer.createTransport({
  host: config.smtp.host,
  port: config.smtp.port,
  secure: config.smtp.port === 465,
  auth: { user: config.smtp.user, pass: config.smtp.pass },
});

export interface EmailOptions {
  to: string;
  subject: string;
  html: string;
}

export async function sendEmail(options: EmailOptions) {
  if (config.env === "test") return; // Skip in test env
  await transporter.sendMail({ from: config.smtp.from, ...options });
}

export function orderConfirmationHtml(params: {
  customerName: string;
  orderNumber: string;
  items: Array<{ name: string; qty: number; price: number }>;
  total: number;
}) {
  const rows = params.items.map((i) => `<tr><td>${i.name} × ${i.qty}</td><td>৳${i.price}</td></tr>`).join("");
  return `
    <div style="font-family:Inter,sans-serif;max-width:600px;margin:0 auto;padding:32px">
      <h2 style="color:#0E0E10">Order Confirmed 🎉</h2>
      <p>Hi ${params.customerName}, thank you for your order at <strong>Ma Choshma Ghor</strong>.</p>
      <p><strong>Order Number:</strong> ${params.orderNumber}</p>
      <table style="width:100%;border-collapse:collapse;margin:16px 0">
        <thead><tr style="background:#F8F7F4"><th>Item</th><th>Price</th></tr></thead>
        <tbody>${rows}</tbody>
        <tfoot><tr><td><strong>Total</strong></td><td><strong>৳${params.total}</strong></td></tr></tfoot>
      </table>
      <p>We will notify you when your order ships.</p>
      <p style="color:#888;font-size:12px">© Ma Choshma Ghor</p>
    </div>`;
}
