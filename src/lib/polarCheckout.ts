import { withTheme } from "@/lib/checkout";

/**
 * Official Polar embed, pinned to one release and checked by hash. Loaded only when a visitor continues to
 * payment, never on page load. To update: change the version and the hash together.
 */
const EMBED = {
  src: "https://cdn.jsdelivr.net/npm/@polar-sh/checkout@0.6.1/dist/embed.global.js",
  integrity: "sha384-e96p3bMSNUJbavzl83jvbh/LCSQfSkbXCpnzovVeJvZR7Cs9PJEEIlJnmC3khotO",
} as const;

/** Covers the script and the payment page together. After that the hosted page takes over. */
const TIMEOUT_MS = 8000;

type PolarCheckout = {
  addEventListener: (type: "close" | "success", listener: () => void) => void;
  close: () => void;
};
type PolarGlobal = {
  EmbedCheckout: {
    /** Resolves once the payment page reports that it has loaded. It never rejects. */
    create: (url: string, options: { theme: "light" | "dark"; onLoaded: () => void }) => Promise<PolarCheckout>;
  };
};
declare global {
  interface Window {
    Polar?: PolarGlobal;
  }
}

let script: Promise<PolarGlobal> | null = null;

function loadEmbed(): Promise<PolarGlobal> {
  if (window.Polar) return Promise.resolve(window.Polar);
  script ??= new Promise<PolarGlobal>((resolve, reject) => {
    const tag = document.createElement("script");
    tag.src = EMBED.src;
    tag.integrity = EMBED.integrity;
    tag.crossOrigin = "anonymous";
    tag.async = true;
    tag.onload = () => (window.Polar ? resolve(window.Polar) : reject(new Error("Polar embed missing")));
    tag.onerror = () => reject(new Error("Polar embed failed to load"));
    document.head.appendChild(tag);
  }).catch((error) => {
    script = null;
    throw error;
  });
  return script;
}

/** Polar only hands out its close() after loading, so an unfinished embed is taken down by hand. */
function removeUnfinishedEmbed() {
  document.querySelectorAll('iframe[src*="embed_origin="]').forEach((frame) => frame.remove());
  document.querySelectorAll(".polar-loader-spinner").forEach((spinner) => spinner.parentElement?.remove());
  document.body.classList.remove("polar-no-scroll");
}

type PolarCheckoutOptions = {
  onLoaded: () => void;
  /** The embed is blocked, offline or too slow. The browser is already on its way to the hosted page. */
  onError: () => void;
  /** The visitor closed Polar without paying. */
  onClose: () => void;
};

/**
 * Opens Polar’s payment overlay. After a payment Polar sends the browser to the Success URL of the checkout
 * link (/thanks). Nothing is unlocked here: the app checks the license key itself.
 * Returns a function that abandons the attempt.
 */
export function openPolarCheckout(url: string, { onLoaded, onError, onClose }: PolarCheckoutOptions) {
  let settled = false;
  const settle = () => {
    if (settled) return false;
    settled = true;
    window.clearTimeout(timer);
    return true;
  };
  const fail = () => {
    if (!settle()) return;
    removeUnfinishedEmbed();
    onError();
    window.location.href = withTheme(url);
  };
  const timer = window.setTimeout(fail, TIMEOUT_MS);

  loadEmbed()
    .then(({ EmbedCheckout }) => {
      if (settled) return;
      return EmbedCheckout.create(url, {
        theme: "light",
        onLoaded: () => {
          if (settle()) onLoaded();
        },
      }).then((checkout) => {
        // Polar removes its overlay right after this event, so wait for that before moving focus.
        checkout.addEventListener("close", () => window.setTimeout(onClose));
      });
    })
    .catch(fail);

  return () => {
    if (settle()) removeUnfinishedEmbed();
  };
}
