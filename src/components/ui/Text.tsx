import { cn } from "@/lib/utils/cn";

type TextProps = React.ComponentProps<"p"> & {
  size?: "sm" | "md" | "lg";
  tone?: "default" | "muted";
};

const sizes: Record<NonNullable<TextProps["size"]>, string> = {
  sm: "text-sm leading-6",
  md: "text-base leading-7",
  lg: "text-lg leading-8",
};

const tones: Record<NonNullable<TextProps["tone"]>, string> = {
  default: "text-ink",
  muted: "text-muted",
};

/** Body copy in the sans typeface. */
export function Text({
  size = "md",
  tone = "default",
  className,
  ...props
}: TextProps) {
  return <p className={cn(sizes[size], tones[tone], className)} {...props} />;
}
