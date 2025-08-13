import { cn } from "../utils/cn";
export default function Input(
  props: React.InputHTMLAttributes<HTMLInputElement>
) {
  return (
    <input
      {...props}
      className={cn(
        "w-full rounded-2xl bg-soft/60 border border-white/10 px-4 h-11 text-sm placeholder:text-white/40 focus:ring-2 focus:ring-accent/60 outline-none",
        props.className
      )}
    />
  );
}
