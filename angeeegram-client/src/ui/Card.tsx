import { cn } from "../utils/cn";
export function Card(props: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      {...props}
      className={cn(
        "rounded-3xl bg-card border border-white/10 shadow-[0_10px_30px_rgba(0,0,0,.35)]",
        props.className
      )}
    />
  );
}
