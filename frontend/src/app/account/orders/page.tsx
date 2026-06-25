import Link from "next/link";
import { Package } from "lucide-react";
import { formatBDT } from "@/lib/utils";

const mockOrders = [
  {
    id: "ord_1",
    orderNumber: "MCG-20001",
    status: "delivered",
    placedAt: "2024-06-10",
    total: 5890,
    items: [{ name: "Aviator Classic", qty: 1, image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=80&q=60" }],
  },
  {
    id: "ord_2",
    orderNumber: "MCG-20002",
    status: "processing",
    placedAt: "2024-07-01",
    total: 1990,
    items: [{ name: "Meridian Blue-Light", qty: 1, image: "https://images.unsplash.com/photo-1633621641958-aa0bb471a5dd?w=80&q=60" }],
  },
];

const statusColor: Record<string, string> = {
  pending: "bg-yellow-50 text-yellow-700",
  confirmed: "bg-blue-50 text-blue-700",
  processing: "bg-purple-50 text-purple-700",
  shipped: "bg-cyan-50 text-cyan-700",
  delivered: "bg-green-50 text-green-700",
  cancelled: "bg-red-50 text-red-600",
};

export default function OrdersPage() {
  if (mockOrders.length === 0) {
    return (
      <div className="flex flex-col items-center py-20 text-center">
        <Package size={40} className="text-charcoal/25" />
        <p className="mt-3 text-sm text-charcoal/55">No orders yet. Start shopping!</p>
        <Link href="/shop" className="mt-4 text-sm font-medium text-copper-600 hover:underline">Shop Now</Link>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {mockOrders.map((order) => (
        <div key={order.id} className="rounded-xl border border-ink/10 bg-white p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <p className="text-sm font-semibold text-ink">{order.orderNumber}</p>
              <p className="mt-0.5 text-xs text-charcoal/50">{order.placedAt}</p>
            </div>
            <div className="flex items-center gap-3">
              <span className={`rounded-full px-3 py-1 text-xs font-semibold capitalize ${statusColor[order.status]}`}>
                {order.status}
              </span>
              <span className="text-sm font-semibold text-ink">{formatBDT(order.total)}</span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-3">
            {order.items.map((item, i) => (
              <div key={i} className="flex items-center gap-2">
                <img src={item.image} alt={item.name} className="h-12 w-12 rounded-lg object-cover" />
                <span className="text-xs text-charcoal/70">{item.name} × {item.qty}</span>
              </div>
            ))}
          </div>
          <Link href={`/account/orders/${order.id}`} className="mt-3 block text-xs font-medium text-copper-600 hover:underline">
            View Order Details →
          </Link>
        </div>
      ))}
    </div>
  );
}
