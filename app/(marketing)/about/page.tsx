import type { Metadata } from "next";
import Link from "next/link";
import { ContentPage, PageHeader, Prose } from "@/components/marketing/prose";
import { Button } from "@/components/ui/button";
import { pageMetadata } from "@/lib/seo";

export const metadata: Metadata = pageMetadata({
  title: "About",
  description:
    "Why TuneForge exists: most people who want a song don't want a career in music. Describe it, and a few minutes later it's in your inbox.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <ContentPage>
      <PageHeader
        title="A song should not need a studio"
        lede="TuneForge exists because the gap between having an idea for a song and hearing it is absurdly wide."
      />

      <Prose className="mt-8">
        <p>
          Most people who want a song do not want a career in music. They want a
          track for a video, a jingle for a shop, something silly for a
          friend&apos;s birthday, or a loop to work to. The traditional answer
          is to learn an instrument, hire someone, or give up. Usually it is
          give up.
        </p>

        <p>
          So TuneForge does the boring version of the dream: you describe the
          song, and a few minutes later it is in your inbox. No session
          musicians, no plugins, no mixing desk.
        </p>

        <h2>How we think about it</h2>
        <p>
          <strong>The wait is the product, not a bug.</strong> Making a song
          properly takes a few minutes. Rather than pretend otherwise with a
          spinner, we do it in the background and email you. Close the tab.
        </p>
        <p>
          <strong>You should not pay for months you do not use.</strong> Credits
          instead of a subscription. Make four songs a year if that is what you
          need.
        </p>
        <p>
          <strong>If it breaks, you should not pay for it.</strong> A song that
          fails to render refunds its credits automatically, without you
          noticing or asking.
        </p>

        <h2>Where it is up to</h2>
        <p>
          TuneForge is new and openly a work in progress. Things will change,
          and some of them will break. If something is wrong or missing,{" "}
          <Link href="/contact">tell us</Link> — at this size, that genuinely
          changes what gets built next.
        </p>
      </Prose>

      <div className="mt-10 flex flex-col gap-3 sm:flex-row">
        <Button
          className="h-11 px-6 text-base"
          nativeButton={false}
          render={<Link href="/signup" />}
        >
          Start with 50 free credits
        </Button>
        <Button
          variant="ghost"
          className="h-11 px-6 text-base"
          nativeButton={false}
          render={<Link href="/contact" />}
        >
          Say hello
        </Button>
      </div>
    </ContentPage>
  );
}
