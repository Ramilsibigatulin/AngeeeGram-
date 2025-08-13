import { cva, type VariantProps } from "class-variance-authority";
import { Slot } from "@radix-ui/react-slot";
import { cn } from "../utils/cn";

const button = cva(
  "inline-flex items-center justify-center rounded-2xl px-4 text-sm font-medium transition focus-visible:ring-2 focus-visible:ring-offset-0 h-10",
  {
    variants: {
      variant: {
        primary:
          "bg-accent hover:opacity-90 text-white shadow-[0_10px_30px_rgba(0,0,0,.35)]",
        outline:
          "border border-white/10 bg-transparent hover:bg-white/5 text-white",
        ghost: "hover:bg-white/5 text-white",
      },
      size: {
        sm: "h-8 px-3 text-xs",
        md: "h-10 px-4",
        lg: "h-12 px-5 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "md" },
  }
);

type ButtonProps = React.ComponentPropsWithoutRef<"button"> &
  VariantProps<typeof button> & {
    asChild?: boolean;
  };

export default function Button({
  className,
  variant,
  size,
  asChild,
  ...props
}: ButtonProps) {
  const Comp = asChild ? Slot : "button";
  return (
    <Comp className={cn(button({ variant, size }), className)} {...props} />
  );
}
