import { cn } from "@/lib/utils/cn";

type ButtonVariant = "primary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

const base =
  "inline-flex items-center justify-center gap-2 rounded-full font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand focus-visible:ring-offset-2 focus-visible:ring-offset-canvas disabled:pointer-events-none disabled:opacity-50";

const variants: Record<ButtonVariant, string> = {
  primary: "bg-brand text-brand-foreground hover:bg-brand/90",
  outline: "border-border text-ink hover:bg-wash border bg-transparent",
  ghost: "text-ink hover:bg-wash bg-transparent",
};

const sizes: Record<ButtonSize, string> = {
  sm: "h-9 px-4 text-sm",
  md: "h-11 px-6 text-sm",
  lg: "h-12 px-8 text-base",
};

type ButtonVariantsOptions = {
  variant?: ButtonVariant;
  size?: ButtonSize;
};

/**
 * Returns the button class string. Use on an `<a>`/`<Link>` to render a link
 * that visually matches `Button` without duplicating styles.
 */
export function buttonVariants({
  variant = "primary",
  size = "md",
}: ButtonVariantsOptions = {}): string {
  return cn(base, variants[variant], sizes[size]);
}

type ButtonProps = React.ComponentProps<"button"> & ButtonVariantsOptions;

export function Button({
  variant,
  size,
  className,
  type = "button",
  ...props
}: ButtonProps) {
  return (
    <button
      type={type}
      className={cn(buttonVariants({ variant, size }), className)}
      {...props}
    />
  );
}
