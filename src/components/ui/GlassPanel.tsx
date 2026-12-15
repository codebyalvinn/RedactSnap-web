type GlassPanelProps = React.ComponentPropsWithoutRef<"div"> & {
  material?: "regular" | "thin" | "thick";
};

const materials = { regular: "glass", thin: "glass-thin", thick: "glass-thick" };

export function GlassPanel({ material = "regular", className = "", ...props }: GlassPanelProps) {
  return <div className={`${materials[material]} ${className}`} {...props} />;
}
