import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, PageHeader, Prose } from "@/components/marketing/prose";
import { pageMetadata } from "@/lib/seo";
import { LEGAL_UPDATED, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Cookies",
  description:
    "TuneForge uses only what it needs to keep you signed in and remember your theme.",
  path: "/cookies",
});

export default function CookiesPage() {
  return (
    <ContentPage>
      <PageHeader
        title="Cookies"
        lede="There is not much to report here, which is the idea."
        updated={LEGAL_UPDATED}
      />

      <Prose className="mt-8">
        <p>
          TuneForge stores a small amount of information in your browser. This
          page says what, and why.
        </p>

        <h2>Keeping you signed in</h2>
        <p>
          When you log in, we set a cookie so you stay logged in as you move
          between pages. Without it you would have to sign in on every click.
          You cannot turn this one off and still use your account.
        </p>

        <h2>Remembering your theme</h2>
        <p>
          Choosing light or dark saves that preference in your browser&apos;s
          local storage. It never leaves your device and it is not tied to your
          account.
        </p>

        <h2>What we do not do</h2>
        <p>
          We do not run advertising cookies, and we do not embed third-party
          trackers to follow you around other websites.
        </p>

        <h2>Clearing them</h2>
        <p>
          Your browser settings let you clear or block all of this. Clearing
          will sign you out and reset your theme to dark.
        </p>

        <h2>Questions</h2>
        <p>
          Email {SUPPORT_EMAIL}, or read the{" "}
          <Link href="/privacy">privacy page</Link> for the fuller picture.
        </p>
      </Prose>
    </ContentPage>
  );
}
