import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { TooltipProvider } from "@/components/ui/tooltip";

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
});

export const metadata: Metadata = {
  title: "Premium Portfolio | Developer",
  description: "Experience-driven portfolio showcasing high-end design and animations.",
};

import { CustomCursor } from "@/components/custom-cursor";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.variable} font-sans antialiased bg-background text-foreground transition-colors duration-300 cursor-none`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
          themes={[
            "light", "dark", "system",
            "blue", "emerald", "rose", "amber", "violet", "cyan",
            "sunset", "ocean", "forest", "lava", "neon", "gold",
            "slate", "crimson", "midnight", "mint", "cyber", "coffee",
            "spring", "galaxy", "sakura",
            "aurora", "infrared", "electric", "peach", "lavender", "teal", "indigo"
          ]}
        >
          <TooltipProvider>
            <CustomCursor />
            {children}
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
