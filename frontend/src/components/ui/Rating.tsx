import { Star } from "lucide-react";
import { cn } from "@/lib/utils";

export function Rating({
  value,
  count,
  size = 14,
  className,
}: {
  value: number;
  count?: number;
  size?: number;
  className?: string;
}) {
  return (
    <div className={cn("flex items-center gap-1.5", className)}>
      <div className="flex items-center" aria-hidden="true">
        {Array.from({ length: 5 }).map((_, i) => (
          <Star
            key={i}
            size={size}
            className={i < Math.round(value) ? "fill-copper-500 text-copper-500" : "fill-mist text-mist"}
          />
        ))}
      </div>
      <span className="sr-only">{value} out of 5 stars</span>
      {count !== undefined && (
        <span className="text-xs text-charcoal/60">({count})</span>
      )}
    </div>
  );
}
