import { cn } from "../utils/cn";

type Props = React.HTMLAttributes<HTMLDivElement> & {
  variant?: "soft" | "glass";
};

export function Card({ className, variant = "soft", ...props }: Props) {
  const base =
    variant === "glass"
      ? "glass rounded-3xl shadow-[0_10px_30px_rgba(0,0,0,.35)]"
      : "rounded-3xl bg-card border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,.35)]";
  return <div {...props} className={cn(base, className)} />;
}
