import Link from "next/link";
import { LensMark } from "@/components/ui/LensMark";

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-[calc(100vh-80px)] items-center justify-center bg-mist/40 px-4 py-12">
      <div className="w-full max-w-md">
        <div className="mb-8 flex justify-center">
          <Link href="/" className="flex items-center gap-2 text-ink">
            <LensMark className="text-copper-600" />
            <span className="font-display text-lg font-semibold">Ma Choshma Ghor</span>
          </Link>
        </div>
        <div className="rounded-xl border border-ink/10 bg-white p-8 shadow-card">
          {children}
        </div>
      </div>
    </div>
  );
}
