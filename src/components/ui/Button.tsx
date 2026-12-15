type ButtonProps = React.ComponentPropsWithoutRef<"a"> & {
  variant?: "primary" | "secondary";
  size?: "sm" | "md";
};

const variants = {
  primary: "bg-accent text-white hover:bg-accent-hover",
  secondary: "text-accent shadow-hairline hover:bg-surface-2",
};

const sizes = {
  sm: "h-8 px-4 text-caption",
  md: "h-11 px-6 text-callout",
};

/** Pill-shaped CTA link. */
export function Button({ variant = "primary", size = "md", className = "", ...props }: ButtonProps) {
  return (
    <a
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-pill font-medium transition-colors ${variants[variant]} ${sizes[size]} ${className}`}
      {...props}
    />
  );
}
