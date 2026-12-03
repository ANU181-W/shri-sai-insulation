"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "next-themes";
import { Button } from "@/components/ui/button";

function useToggleTheme() {
  const { resolvedTheme, setTheme } = useTheme();
  return () => setTheme(resolvedTheme === "dark" ? "light" : "dark");
}

/** One click switches between light and dark. */
export function ThemeToggle() {
  const toggle = useToggleTheme();
  return (
    <Button
      variant="outline"
      size="icon-lg"
      className="size-11 rounded-xl"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
    >
      {/* Both icons render on the server; CSS shows the right one, so there is no flash. */}
      <Moon className="size-5 dark:hidden" strokeWidth={1.75} />
      <Sun className="hidden size-5 dark:block" strokeWidth={1.75} />
    </Button>
  );
}

/** Full-width version for the mobile menu. */
export function ThemeToggleRow() {
  const toggle = useToggleTheme();
  return (
    <Button variant="outline" size="xl" onClick={toggle} className="w-full">
      <Moon className="dark:hidden" strokeWidth={1.75} />
      <Sun className="hidden dark:block" strokeWidth={1.75} />
      <span className="dark:hidden">Switch to dark mode</span>
      <span className="hidden dark:inline">Switch to light mode</span>
    </Button>
  );
}
