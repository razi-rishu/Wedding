import { cn } from "@/lib/utils/cn";

type SectionProps = React.ComponentProps<"section"> & {
  spacing?: "sm" | "md" | "lg";
};

const spacings: Record<NonNullable<SectionProps["spacing"]>, string> = {
  sm: "py-12 sm:py-16",
  md: "py-16 sm:py-24",
  lg: "py-24 sm:py-32",
};

/** Vertical rhythm wrapper for page sections. */
export function Section({ spacing = "md", className, ...props }: SectionProps) {
  return <section className={cn(spacings[spacing], className)} {...props} />;
}
