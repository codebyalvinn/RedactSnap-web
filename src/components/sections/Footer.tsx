import { product } from "@/lib/site";

export function Footer() {
  return (
    <footer className="border-t border-hairline">
      <div className="mx-auto flex max-w-[1120px] flex-col gap-2 px-6 py-8 text-caption text-ink-2 md:flex-row md:justify-between">
        <p>
          This website uses no analytics and sets no cookies. {product.paymentProvider}’s checkout loads, from{" "}
          {product.paymentProvider} and the jsDelivr CDN, only when you continue to payment.
        </p>
        <p>
          © {product.copyrightYear} {product.name}
        </p>
      </div>
    </footer>
  );
}
