type Props = { src?: string; alt?: string; size?: number };
export default function Avatar({ src, alt = "", size = 44 }: Props) {
  return (
    <img
      src={
        src ??
        `https://api.dicebear.com/9.x/identicon/svg?seed=${encodeURIComponent(
          alt || "user"
        )}`
      }
      alt={alt}
      width={size}
      height={size}
      className="rounded-full object-cover border border-white/10"
    />
  );
}
