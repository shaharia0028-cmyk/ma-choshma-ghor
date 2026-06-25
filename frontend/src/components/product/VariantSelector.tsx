"use client";

import { ProductVariant } from "@/types";
import { cn } from "@/lib/utils";

export function VariantSelector({
  variants,
  selected,
  onSelect,
  quantity,
  onQuantityChange,
}: {
  variants: ProductVariant[];
  selected: ProductVariant;
  onSelect: (v: ProductVariant) => void;
  quantity: number;
  onQuantityChange: (q: number) => void;
}) {
  return (
    <div className="space-y-6">
      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">
          Colour: <span className="text-ink">{selected.color}</span>
        </h3>
        <div className="mt-2.5 flex gap-2.5">
          {variants.map((v) => (
            <button
              key={v.id}
              onClick={() => onSelect(v)}
              aria-label={v.label}
              aria-pressed={v.id === selected.id}
              className={cn(
                "h-9 w-9 rounded-full border-2 transition-transform hover:scale-105",
                v.id === selected.id ? "border-copper-500" : "border-transparent"
              )}
              style={{ backgroundColor: v.colorHex }}
            >
              <span className="sr-only">{v.label}</span>
            </button>
          ))}
        </div>
        {selected.stock <= 5 && selected.stock > 0 && (
          <p className="mt-2 text-xs font-medium text-copper-600">
            Only {selected.stock} left in this colour
          </p>
        )}
      </div>

      <div>
        <h3 className="text-xs font-semibold uppercase tracking-wide text-charcoal/50">Quantity</h3>
        <div className="mt-2.5 inline-flex items-center rounded border border-ink/15">
          <button
            onClick={() => onQuantityChange(Math.max(1, quantity - 1))}
            className="flex h-10 w-10 items-center justify-center text-lg hover:bg-mist"
            aria-label="Decrease quantity"
          >
            −
          </button>
          <span className="w-10 text-center text-sm font-medium">{quantity}</span>
          <button
            onClick={() => onQuantityChange(Math.min(selected.stock, quantity + 1))}
            className="flex h-10 w-10 items-center justify-center text-lg hover:bg-mist"
            aria-label="Increase quantity"
          >
            +
          </button>
        </div>
      </div>
    </div>
  );
}
