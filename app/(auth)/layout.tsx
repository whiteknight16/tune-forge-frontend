import Link from "next/link";
import { Logo } from "@/components/brand/logo";

// Auth pages stand alone — no nav, nothing to click away to (design.md §9).
export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="flex flex-1 flex-col items-center justify-center px-6 py-16">
      <Link
        href="/"
        className="rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
        aria-label="TuneForge home"
      >
        <Logo />
      </Link>
      <div className="mt-8 w-full max-w-sm">{children}</div>
    </main>
  );
}
