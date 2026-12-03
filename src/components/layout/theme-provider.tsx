"use client";

import { ThemeProvider as NextThemesProvider } from "next-themes";

/** Light by default; the visitor's choice of light or dark is remembered. */
export function ThemeProvider({ children }: { children: React.ReactNode }) {
  return (
    <NextThemesProvider
      attribute="class"
      defaultTheme="light"
      enableSystem={false}
      themes={["light", "dark"]}
      storageKey="ssi-theme"
      disableTransitionOnChange
    >
      {children}
    </NextThemesProvider>
  );
}
