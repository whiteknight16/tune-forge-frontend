import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, PageHeader, Prose } from "@/components/marketing/prose";
import { pageMetadata } from "@/lib/seo";
import { LEGAL_UPDATED, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Terms",
  description: "The rules for using TuneForge, in plain language.",
  path: "/terms",
});

export default function TermsPage() {
  return (
    <ContentPage>
      <PageHeader
        title="Terms"
        lede="The rules for using TuneForge, in plain language."
        updated={LEGAL_UPDATED}
      />

      <Prose className="mt-8">
        <p>
          Using TuneForge means agreeing to what is on this page. We have tried
          to keep it short and readable rather than impressive.
        </p>

        <h2>Your account</h2>
        <p>
          You need an account to make songs. Keep your password to yourself —
          anything done through your account is treated as done by you. Tell us
          if you think someone else has got in.
        </p>

        <h2>Credits</h2>
        <ul>
          <li>
            Credits are prepaid units you spend to generate songs. They are not
            money, have no cash value, and cannot be transferred between
            accounts.
          </li>
          <li>New accounts start with 50 free credits.</li>
          <li>
            What a song costs depends on how long it is. The cost is shown
            before you confirm.
          </li>
          <li>
            If a song fails to render, its credits go back to your balance
            automatically.
          </li>
        </ul>

        <h2>The songs you make</h2>
        <p>
          You can use the songs you generate for personal and commercial
          projects. You are responsible for what you ask for: if a prompt is
          designed to produce something you have no right to make, that is on
          you, not on us.
        </p>

        <h2>What you may not do</h2>
        <ul>
          <li>
            Generate anything illegal, or anything that infringes someone
            else&apos;s rights.
          </li>
          <li>
            Imitate a real person&apos;s voice, name, or likeness without their
            permission.
          </li>
          <li>Generate hateful or abusive material.</li>
          <li>
            Hammer the service with automated requests, or try to work around
            credit limits.
          </li>
        </ul>
        <p>
          Break these and we may suspend or close your account. If we do that
          without good reason, we will refund your unused credits.
        </p>

        <h2>Availability</h2>
        <p>
          TuneForge is a young product. Features will change, and it will
          occasionally be down. We do not promise that generation always
          succeeds or that any particular song will meet your expectations —
          which is why failed songs are refunded.
        </p>

        <h2>Liability</h2>
        <p>
          TuneForge is provided as is. To the extent the law allows, we are not
          liable for indirect or consequential losses arising from using it.
          Nothing here limits liability that cannot legally be limited.
        </p>

        <h2>Ending things</h2>
        <p>
          You can close your account whenever you like. See{" "}
          <Link href="/refunds">refunds</Link> for what happens to credits you
          have paid for.
        </p>

        <h2>Changes</h2>
        <p>
          If these terms change, we will update the date at the top and tell you
          about anything significant. Questions: {SUPPORT_EMAIL}.
        </p>
      </Prose>
    </ContentPage>
  );
}
