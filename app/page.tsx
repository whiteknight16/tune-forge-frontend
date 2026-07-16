import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { SiteHeader } from "@/components/marketing/site-header";
import { SiteFooter } from "@/components/marketing/site-footer";
import { DemoPlayer } from "@/components/tuneforge/demo-player";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

// The marker is elapsed time, not a step number: when you're involved, and
// when you're free to walk away, is the actual story.
const steps = [
  {
    at: "0:00",
    title: "You describe it",
    body: "Mood, genre, language, length. Stuck on wording? Refine with AI turns a rough line into a real prompt.",
  },
  {
    at: "0:30",
    title: "You close the tab",
    body: "Writing, performing, and mixing happen on our machines, not in your browser. Nothing to babysit.",
  },
  {
    at: "~4:00",
    title: "It lands in your inbox",
    body: "Play it, download it, keep it. If a song ever fails to render, your credits go straight back.",
  },
];

const plans = [
  {
    name: "Starter",
    price: "$9",
    credits: "500 credits",
    detail: "About 12 songs at two minutes each.",
    features: ["All genres and languages", "Refine with AI", "MP3 downloads"],
    popular: false,
  },
  {
    name: "Creator",
    price: "$19",
    credits: "1,200 credits",
    detail: "About 30 songs at two minutes each.",
    features: [
      "Everything in Starter",
      "Priority in the queue",
      "Email when a song lands",
    ],
    popular: true,
  },
  {
    name: "Studio",
    price: "$39",
    credits: "3,000 credits",
    detail: "About 75 songs at two minutes each.",
    features: [
      "Everything in Creator",
      "Longest track lengths",
      "Credits never expire",
    ],
    popular: false,
  },
];

export default function Home() {
  return (
    <>
      <SiteHeader />

      <main className="flex-1">
        {/* Hero — the words and the artifact they produce, side by side */}
        <section className="relative overflow-hidden">
          <Image
            src="/brand/hero-glow.svg"
            alt=""
            aria-hidden="true"
            width={1200}
            height={600}
            fetchPriority="high"
            className="pointer-events-none absolute inset-x-0 -top-52 -z-10 h-150 w-full opacity-70 select-none dark:opacity-100"
          />

          <div className="mx-auto max-w-6xl px-6 pt-16 pb-16 sm:pt-24 sm:pb-20">
            <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
              <div>
                <h1 className="font-display text-5xl font-extrabold tracking-tighter text-balance sm:text-6xl">
                  Describe it once. Walk away with a{" "}
                  <span className="bg-linear-to-br from-brand-from to-brand-to bg-clip-text text-transparent">
                    song
                  </span>
                  .
                </h1>

                <p className="mt-6 max-w-md text-lg text-muted-foreground text-pretty">
                  TuneForge writes the words, sings them, and mixes the track.
                  Real vocals, any genre, your language — usually done before
                  your coffee is.
                </p>

                <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                  <Button
                    className="h-11 w-full px-6 text-base sm:w-auto"
                    nativeButton={false}
                    render={<Link href="/signup" />}
                  >
                    Start with 50 free credits
                  </Button>
                  <Button
                    variant="ghost"
                    className="h-11 w-full px-6 text-base sm:w-auto"
                    nativeButton={false}
                    render={<Link href="#how-it-works" />}
                  >
                    See how it works
                  </Button>
                </div>

                <p className="mt-4 text-xs text-muted-foreground">
                  No card needed. That&apos;s roughly your first song, free.
                </p>
              </div>

              <DemoPlayer
                src="/demo/sample.mp3"
                prompt="a slow lo-fi track for a rainy Sunday, no vocals"
                tags={["Lo-fi", "Instrumental"]}
              />
            </div>
          </div>
        </section>

        {/* How it works — a timeline, because the timing is the promise */}
        <section
          id="how-it-works"
          className="scroll-mt-24 border-t py-16 sm:py-20"
        >
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold tracking-tight">
                Four minutes, and you spend thirty seconds of them
              </h2>
              <p className="mt-3 text-muted-foreground">
                The forge runs without you. That&apos;s the whole point.
              </p>
            </div>

            <ol className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {steps.map((step) => (
                <li key={step.title}>
                  <Card className="h-full transition-colors duration-150 hover:border-primary/30">
                    <CardHeader>
                      <span className="font-display text-2xl font-bold tabular-nums text-primary">
                        {step.at}
                      </span>
                      <CardTitle className="mt-3 text-lg font-semibold">
                        {step.title}
                      </CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">
                        {step.body}
                      </p>
                    </CardContent>
                  </Card>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* Pricing preview */}
        <section id="pricing" className="scroll-mt-24 border-t py-16 sm:py-20">
          <div className="mx-auto max-w-6xl px-6">
            <div className="max-w-xl">
              <h2 className="font-display text-3xl font-bold tracking-tight">
                Pay for songs, not months
              </h2>
              <p className="mt-3 text-muted-foreground">
                Credits, no subscription. A two-minute song costs about 40.
              </p>
            </div>

            <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
              {plans.map((plan) => (
                <Card
                  key={plan.name}
                  className={
                    plan.popular
                      ? "border-primary"
                      : "transition-colors duration-150 hover:border-primary/30"
                  }
                >
                  <CardHeader>
                    <div className="flex items-center justify-between gap-2">
                      <CardTitle className="text-lg font-semibold">
                        {plan.name}
                      </CardTitle>
                      {plan.popular && (
                        <Badge className="rounded-full">Popular</Badge>
                      )}
                    </div>
                    <div className="mt-3 flex items-baseline gap-2">
                      <span className="font-display text-4xl font-extrabold tracking-tighter tabular-nums">
                        {plan.price}
                      </span>
                      <span className="text-sm tabular-nums text-muted-foreground">
                        {plan.credits}
                      </span>
                    </div>
                    <CardDescription className="mt-1">
                      {plan.detail}
                    </CardDescription>
                  </CardHeader>

                  <CardContent className="flex flex-col gap-4">
                    <ul className="flex flex-col gap-2">
                      {plan.features.map((feature) => (
                        <li key={feature} className="flex items-start gap-2">
                          <Check className="mt-0.5 size-4 shrink-0 text-primary" />
                          <span className="text-sm text-muted-foreground">
                            {feature}
                          </span>
                        </li>
                      ))}
                    </ul>
                    <Button
                      variant="secondary"
                      className="h-9 w-full"
                      nativeButton={false}
                      render={<Link href="/signup" />}
                    >
                      Get {plan.name}
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>

            <p className="mt-6 text-xs text-muted-foreground">
              Every new account starts with 50 free credits. A song that fails
              to render is refunded automatically.
            </p>
          </div>
        </section>
      </main>

      <SiteFooter />
    </>
  );
}
