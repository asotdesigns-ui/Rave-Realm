import Image from "next/image";

/**
 * A rounded photo tile. With no `src`, it shows the brand gradient so layouts still look right.
 * `caption` is used only as alt text — nothing is printed over the photo.
 */
export default function PhotoTile({ src, alt, caption, className = "", sizes = "(min-width: 1024px) 33vw, 100vw", priority, children }) {
  return (
    <figure className={`group relative overflow-hidden rounded-[18px] ${src ? "bg-ink" : "photo-fill"} ${className}`}>
      {src && (
        <Image
          src={src}
          alt={alt || caption || ""}
          fill
          sizes={sizes}
          priority={priority}
          className="object-cover transition-transform duration-700 group-hover:scale-[1.03]"
        />
      )}
      {children}
    </figure>
  );
}
