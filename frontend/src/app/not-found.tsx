import Link from "next/link";
import { LensMark } from "@/components/ui/LensMark";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] flex-col items-center justify-center px-4 text-center">
      <LensMark className="h-14 text-copper-300" />
      <h1 className="mt-6 font-display text-6xl font-semibold text-ink">404</h1>
      <p className="mt-3 text-lg font-medium text-charcoal/70">Page not found</p>
      <p className="mt-2 max-w-sm text-sm text-charcoal/50">
        The page you are looking for does not exist or may have moved.
      </p>
      <div className="mt-8 flex gap-4">
        <Link href="/"
          className="inline-flex h-11 items-center justify-center rounded bg-ink px-6 text-sm font-medium text-paper hover:bg-copper-600 transition-colors">
          Go Home
        </Link>
        <Link href="/shop"
          className="inline-flex h-11 items-center justify-center rounded border border-ink/20 px-6 text-sm font-medium text-ink hover:border-ink transition-colors">
          Shop Eyewear
        </Link>
      </div>
    </div>
  );
}
