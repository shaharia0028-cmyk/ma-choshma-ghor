import Link from "next/link";

export default function VerifyEmailPage() {
  return (
    <div className="text-center">
      <p className="text-4xl">✅</p>
      <h1 className="mt-4 font-display text-2xl font-semibold text-ink">Email verified</h1>
      <p className="mt-2 text-sm text-charcoal/60">
        Your email address has been verified. You can now sign in to your account.
      </p>
      <Link href="/login"
        className="mt-6 inline-flex h-11 items-center justify-center rounded bg-ink px-8 text-sm font-medium text-paper hover:bg-copper-600">
        Sign In
      </Link>
    </div>
  );
}
