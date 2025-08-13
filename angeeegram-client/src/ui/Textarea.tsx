import { cn } from "../utils/cn";
export default function Textarea(
  props: React.TextareaHTMLAttributes<HTMLTextAreaElement>
) {
  return (
    <textarea
      {...props}
      className={cn(
        "w-full rounded-2xl bg-soft/60 border border-white/10 px-4 py-3 text-sm placeholder:text-white/40 focus:ring-2 focus:ring-accent/60 outline-none",
        props.className
      )}
    />
  );
}
