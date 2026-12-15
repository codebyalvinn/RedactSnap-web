import type { Metadata, Viewport } from "next";
import { MotionProvider } from "@/components/ui/MotionProvider";
import { links, product } from "@/lib/site";
import "./globals.css";

const title = `${product.name} · Auto-redact screenshots on your Mac`;
const description = `Press ${product.shortcut}, select an area, and ${product.name} blurs emails, API keys, phone numbers, card numbers and IPs, then copies it. 100% on-device.`;
const image = { url: "/og.jpg", width: 1200, height: 630, alt: `${product.name}: share screenshots, not secrets.` };

export const metadata: Metadata = {
  metadataBase: new URL(links.site),
  title,
  description,
  applicationName: product.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", url: "/", siteName: product.name, locale: "en_US", title, description, images: [image] },
  twitter: { card: "summary_large_image", title, description, images: [image] },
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
