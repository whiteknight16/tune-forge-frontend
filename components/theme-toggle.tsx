"use client";

import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";

/**
 * Which icon shows is driven by the `dark` class rather than React state: the
 * server can't know the stored theme, and next-themes sets the class before
 * paint. Rendering both and letting CSS choose avoids both a hydration
 * mismatch and the icon flash a mounted-guard would leave behind.
 */
export function ThemeToggle() {
  const { resolvedTheme, setTheme } = useTheme();

  return (
    <Tooltip>
      <TooltipTrigger
        render={
          <Button
            variant="ghost"
            size="icon"
            onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
          />
        }
      >
        <Sun className="hidden size-4 dark:block" />
        <Moon className="size-4 dark:hidden" />
        <span className="sr-only hidden dark:inline">Switch to light mode</span>
        <span className="sr-only dark:hidden">Switch to dark mode</span>
      </TooltipTrigger>
      <TooltipContent>
        <span className="hidden dark:inline">Switch to light mode</span>
        <span className="dark:hidden">Switch to dark mode</span>
      </TooltipContent>
    </Tooltip>
  );
}
