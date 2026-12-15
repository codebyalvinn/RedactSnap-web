import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { links, product } from "@/lib/site";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(links.site),
  title: `${product.name} · Auto-redact screenshots on your Mac`,
  description:
    "Press ⌘⇧X, select an area, and RedactSnap blurs emails, API keys, phone numbers, card numbers and IPs, then copies it. 100% on-device.",
};

export const viewport: Viewport = {
  themeColor: "#ffffff",
  colorScheme: "light",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full bg-canvas font-sans text-ink">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
