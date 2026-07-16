import Link from "next/link";
import { Logo } from "@/components/brand/logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { Button } from "@/components/ui/button";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link
          href="/"
          className="rounded-lg outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
          aria-label="TuneForge home"
        >
          <Logo />
        </Link>

        <nav className="flex items-center gap-1">
          <Button
            variant="ghost"
            className="hidden h-9 px-3 sm:inline-flex"
            nativeButton={false}
            render={<Link href="/#how-it-works" />}
          >
            How it works
          </Button>
          <Button
            variant="ghost"
            className="hidden h-9 px-3 sm:inline-flex"
            nativeButton={false}
            render={<Link href="/#pricing" />}
          >
            Pricing
          </Button>
          <ThemeToggle />
          <Button
            variant="ghost"
            className="h-9 px-3"
            nativeButton={false}
            render={<Link href="/login" />}
          >
            Log in
          </Button>
          <Button
            variant="secondary"
            className="h-9 px-3"
            nativeButton={false}
            render={<Link href="/signup" />}
          >
            Sign up
          </Button>
        </nav>
      </div>
    </header>
  );
}
