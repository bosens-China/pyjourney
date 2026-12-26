import type { ComponentProps } from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[0.72rem] font-medium whitespace-nowrap transition-colors",
  {
    variants: {
      variant: {
        default: "border-transparent bg-primary text-primary-foreground",
        secondary: "border-book-line bg-secondary text-muted-foreground",
        outline: "border-border bg-card text-foreground",
        brand: "border-primary/35 bg-accent text-accent-foreground",
        emerald: "border-book-emerald/30 bg-book-emerald-soft text-book-emerald",
        amber: "border-book-amber/30 bg-book-amber-soft text-book-amber",
        crimson: "border-book-crimson/30 bg-book-crimson-soft text-book-crimson",
      },
    },
    defaultVariants: {
      variant: "secondary",
    },
  },
);

export type BadgeProps = ComponentProps<"span"> &
  VariantProps<typeof badgeVariants>;

export function Badge({ className, variant, ...props }: BadgeProps) {
  return (
    <span className={cn(badgeVariants({ variant, className }))} {...props} />
  );
}
