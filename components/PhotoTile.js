import Image from "next/image";

/**
 * A rounded photo tile with a small uppercase caption in the corner.
 * With no `src`, it shows the brand gradient so layouts still look right.
 */
export default function PhotoTile({ src, alt, caption, className = "", sizes = "(min-width: 1024px) 33vw, 100vw", priority }) {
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
      {caption && (
        <figcaption className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/60 to-transparent px-4 pb-3 pt-10 text-[10px] font-medium uppercase tracking-[0.16em] text-white/85">
          {caption}
        </figcaption>
      )}
    </figure>
  );
}
