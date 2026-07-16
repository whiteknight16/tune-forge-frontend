import type { Metadata } from "next";
import Link from "next/link";
import { Mail } from "lucide-react";
import { ContentPage, PageHeader, Prose } from "@/components/marketing/prose";
import { Card, CardContent } from "@/components/ui/card";
import { pageMetadata } from "@/lib/seo";
import { SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Contact",
  description: "How to reach TuneForge about a song, a payment, or your data.",
  path: "/contact",
});

// Until a real address is filled in, show it as plain text — a mailto: link
// that goes nowhere is worse than no link.
const isPlaceholder = SUPPORT_EMAIL.startsWith("[");

export default function ContactPage() {
  return (
    <ContentPage>
      <PageHeader
        title="Contact"
        lede="One address, read by the people who build this."
      />

      <Card className="mt-8">
        <CardContent className="flex items-center gap-4">
          <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-secondary">
            <Mail className="size-4 text-primary" />
          </span>
          <div className="min-w-0">
            <p className="text-xs tracking-widest text-muted-foreground uppercase">
              Email
            </p>
            {isPlaceholder ? (
              <p className="text-lg font-semibold break-all">{SUPPORT_EMAIL}</p>
            ) : (
              <a
                href={`mailto:${SUPPORT_EMAIL}`}
                className="rounded-sm text-lg font-semibold break-all text-primary underline underline-offset-4 outline-none focus-visible:ring-3 focus-visible:ring-ring/50"
              >
                {SUPPORT_EMAIL}
              </a>
            )}
          </div>
        </CardContent>
      </Card>

      <Prose className="mt-8">
        <h2>What to write about</h2>
        <ul>
          <li>
            <strong>A song went wrong.</strong> Send the prompt you used. If it
            failed to render, your credits have already been returned
            automatically.
          </li>
          <li>
            <strong>Billing and refunds.</strong> Write from the address on your
            account and say which purchase you mean. The{" "}
            <Link href="/refunds">refunds page</Link> covers the usual cases.
          </li>
          <li>
            <strong>Your data.</strong> To see, correct, export, or delete what
            we hold, just ask. See <Link href="/privacy">privacy</Link>.
          </li>
          <li>
            <strong>Anything else.</strong> Ideas, complaints, and bug reports
            are all welcome, and all read.
          </li>
        </ul>
      </Prose>
    </ContentPage>
  );
}
