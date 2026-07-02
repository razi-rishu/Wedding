import { cn } from "@/lib/utils/cn";

type HeadingProps = React.ComponentProps<"h2"> & {
  /** Semantic heading level (defaults to h2). */
  as?: "h1" | "h2" | "h3" | "h4";
  size?: "sm" | "md" | "lg" | "xl";
};

const sizes: Record<NonNullable<HeadingProps["size"]>, string> = {
  sm: "text-2xl sm:text-3xl",
  md: "text-3xl sm:text-4xl",
  lg: "text-4xl sm:text-5xl",
  xl: "text-5xl sm:text-6xl",
};

/** Serif display heading. Choose the semantic level with `as`. */
export function Heading({
  as: Tag = "h2",
  size = "lg",
  className,
  ...props
}: HeadingProps) {
  return (
    <Tag
      className={cn(
        "font-serif font-medium tracking-tight text-balance text-ink",
        sizes[size],
        className,
      )}
      {...props}
    />
  );
}
