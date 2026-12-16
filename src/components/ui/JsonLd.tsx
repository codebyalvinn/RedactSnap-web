import { available, links, product } from "@/lib/site";

/** schema.org SoftwareApplication. No ratings or download counts: we have none. */
export function JsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: product.name,
    description: product.tagline,
    url: new URL("/", links.site).toString(),
    softwareVersion: product.version,
    applicationCategory: "UtilitiesApplication",
    operatingSystem: `${product.minMacOS} or later`,
    offers: { "@type": "Offer", price: product.price.amount, priceCurrency: product.price.currency },
    ...(available.download ? { downloadUrl: links.download } : {}),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}
