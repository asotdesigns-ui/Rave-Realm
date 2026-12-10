import Image from "next/image";

/** The Rave Realm graffiti logo (public/brand/rave-realm-logo.png, 600×580). */
export default function BrandLogo({ height = 52, priority = false, className = "" }) {
  const width = Math.round((height * 600) / 580);
  return (
    <Image
      src="/brand/rave-realm-logo.png"
      alt="Rave Realm"
      width={width}
      height={height}
      priority={priority}
      className={`h-auto select-none drop-shadow-[0_4px_18px_rgba(255,77,157,0.25)] ${className}`}
      style={{ width, height: "auto" }}
    />
  );
}
