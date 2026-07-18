type Props = { src?: string; alt?: string; size?: number };
export default function Avatar({ src, alt = "", size = 44 }: Props) {
  const url =
    src ??
    `https://api.dicebear.com/9.x/identicon/svg?seed=${encodeURIComponent(
      alt || "user"
    )}`;
  return (
    <span
      className="inline-flex p-[2px] rounded-full bg-[linear-gradient(90deg,var(--color-accent),var(--color-accent-2))] glow"
      style={{ width: size + 4, height: size + 4 }}
    >
      <img
        src={url}
        alt={alt}
        width={size}
        height={size}
        className="rounded-full object-cover border border-white/10 bg-soft"
      />
    </span>
  );
}
