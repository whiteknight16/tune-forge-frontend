import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, PageHeader, Prose } from "@/components/marketing/prose";
import { pageMetadata } from "@/lib/seo";
import { LEGAL_UPDATED, SUPPORT_EMAIL } from "@/lib/site";

export const metadata: Metadata = pageMetadata({
  title: "Privacy",
  description:
    "What TuneForge collects when you make a song, and what we do with it.",
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <ContentPage>
      <PageHeader
        title="Privacy"
        lede="What we collect when you make a song, and what we do with it."
        updated={LEGAL_UPDATED}
      />

      <Prose className="mt-8">
        <p>
          TuneForge takes a description of a song and gives you back a finished
          track. Doing that means handling some of your information. This page
          explains which parts, and why.
        </p>

        <h2>What we collect</h2>
        <ul>
          <li>
            <strong>Your account.</strong> The email address you sign up with,
            and a password.
          </li>
          <li>
            <strong>What you create.</strong> The prompts you write, the
            settings you choose (genre, mood, language, length), and the songs
            generated from them.
          </li>
          <li>
            <strong>Credits and purchases.</strong> Your balance and a record of
            each transaction. Card details are handled by our payment provider
            and do not reach our servers.
          </li>
          <li>
            <strong>Technical data.</strong> Ordinary server logs, such as IP
            address and browser type, used to keep the service running and to
            spot abuse.
          </li>
        </ul>

        <h2>What we use it for</h2>
        <ul>
          <li>Running your account and showing your credit balance.</li>
          <li>Generating the songs you ask for.</li>
          <li>Taking payment when you buy credits.</li>
          <li>Emailing you when a song is ready, if you want us to.</li>
          <li>Keeping the service working and preventing abuse.</li>
        </ul>
        <p>
          We do not sell your information, and we do not use your songs or
          prompts to advertise to you.
        </p>

        <h2>Who else handles it</h2>
        <p>
          Running TuneForge means relying on other companies. Each one only
          receives what it needs to do its job:
        </p>
        <ul>
          <li>Hosting and database providers, which store your account.</li>
          <li>File storage, which holds your generated songs.</li>
          <li>
            An AI music provider, which receives your prompt and settings in
            order to produce the track.
          </li>
          <li>A payment provider, which processes credit purchases.</li>
          <li>An email provider, which delivers notifications.</li>
        </ul>

        <h2>Your prompts and songs</h2>
        <p>
          Your prompt is sent to our music provider so a song can be made from
          it. Finished songs are stored so you can play and download them from
          your library. Delete a song and we remove it from your library.
        </p>

        <h2>How long we keep it</h2>
        <p>
          We keep your account information for as long as your account is open.
          Close your account and we delete it, apart from records we have to
          hold on to for accounting — a purchase receipt, for example.
        </p>

        <h2>Your choices</h2>
        <p>
          You can ask to see the information we hold about you, correct it,
          export it, or have it deleted. You can close your account at any time.
          To do any of these, <Link href="/contact">get in touch</Link>.
        </p>

        <h2>Security</h2>
        <p>
          We take reasonable steps to protect your information. No online
          service can promise perfect security, and we will not pretend
          otherwise.
        </p>

        <h2>Children</h2>
        <p>
          TuneForge is not intended for children under 13, and we do not
          knowingly collect their information.
        </p>

        <h2>Changes</h2>
        <p>
          If this page changes, we will update the date at the top. Significant
          changes will be told to you directly.
        </p>

        <h2>Contact</h2>
        <p>
          Questions about any of this? Email us at {SUPPORT_EMAIL}, or use the{" "}
          <Link href="/contact">contact page</Link>.
        </p>
      </Prose>
    </ContentPage>
  );
}
