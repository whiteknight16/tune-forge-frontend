import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, PageHeader, Prose } from "@/components/marketing/prose";
import { pageMetadata } from "@/lib/seo";
import { LEGAL_UPDATED, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Refunds",
  description:
    "When credits come back automatically, and how to ask for a refund on a purchase.",
  path: "/refunds",
});

export default function RefundsPage() {
  return (
    <ContentPage>
      <PageHeader
        title="Refunds"
        lede="When credits come back on their own, and how to ask for the rest."
        updated={LEGAL_UPDATED}
      />

      <Prose className="mt-8">
        <h2>A song that fails costs you nothing</h2>
        <p>
          If a song fails to render, its credits return to your balance
          automatically. You do not have to ask, and you do not have to notice.
          This is the most common case, and it is handled for you.
        </p>

        <h2>Credits you bought but have not used</h2>
        <p>
          If you have bought credits and not spent them, contact us within 14
          days of the purchase and we will refund it.
        </p>

        <h2>Credits you have already spent</h2>
        <p>
          Once a song has been generated, the work has been done and the compute
          paid for, so spent credits are not refundable. If a song came out
          badly, that is not the same as a song failing — tell us anyway, since
          it is the sort of thing we want to know about.
        </p>

        <h2>Asking for a refund</h2>
        <p>
          Email {SUPPORT_EMAIL} from the address on your account and say which
          purchase you mean. Refunds go back to the payment method you used.
        </p>

        <h2>Closing your account</h2>
        <p>
          You can close your account at any time. Unused free credits are not
          refundable, since they were not paid for. Unused paid credits follow
          the 14-day rule above.
        </p>

        <p>
          See also <Link href="/terms">terms</Link>.
        </p>
      </Prose>
    </ContentPage>
  );
}
