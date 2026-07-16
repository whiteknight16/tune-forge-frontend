import { cn } from "@/lib/utils";

/**
 * Long-form typography for legal and story pages. Styles are applied by
 * descendant selector so page bodies stay readable as plain markup — no
 * className on every paragraph. Tailwind only; no typography plugin.
 */
export function Prose({
  className,
  children,
}: {
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        "max-w-none text-sm/6 text-muted-foreground",
        "[&>h2]:mt-10 [&>h2]:mb-3 [&>h2]:font-display [&>h2]:text-xl [&>h2]:font-bold [&>h2]:tracking-tight [&>h2]:text-foreground",
        "[&>h3]:mt-6 [&>h3]:mb-2 [&>h3]:text-base [&>h3]:font-semibold [&>h3]:text-foreground",
        "[&>p]:mb-4",
        "[&>ul]:mb-4 [&>ul]:flex [&>ul]:flex-col [&>ul]:gap-2 [&>ul]:pl-5 [&>ul>li]:list-disc",
        "[&>ol]:mb-4 [&>ol]:flex [&>ol]:flex-col [&>ol]:gap-2 [&>ol]:pl-5 [&>ol>li]:list-decimal",
        "[&_strong]:font-semibold [&_strong]:text-foreground",
        "[&_a]:text-primary [&_a]:underline [&_a]:underline-offset-4 [&_a]:transition-colors [&_a]:duration-150 hover:[&_a]:text-primary/80",
        className
      )}
    >
      {children}
    </div>
  );
}

export function PageHeader({
  title,
  lede,
  updated,
}: {
  title: string;
  lede?: string;
  updated?: string;
}) {
  return (
    <div className="border-b pb-8">
      <h1 className="font-display text-4xl font-extrabold tracking-tighter text-balance sm:text-5xl">
        {title}
      </h1>
      {lede && (
        <p className="mt-4 max-w-xl text-lg text-muted-foreground text-pretty">
          {lede}
        </p>
      )}
      {updated && (
        <p className="mt-4 text-xs tabular-nums text-muted-foreground">
          Last updated {updated}
        </p>
      )}
    </div>
  );
}

export function ContentPage({
  children,
  wide = false,
}: {
  children: React.ReactNode;
  wide?: boolean;
}) {
  return (
    <div
      className={cn(
        "mx-auto px-6 py-16 sm:py-20",
        wide ? "max-w-6xl" : "max-w-3xl"
      )}
    >
      {children}
    </div>
  );
}
