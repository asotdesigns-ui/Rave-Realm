import { GENRES } from "@/lib/site";
import { Asterisk } from "./Icons";

export default function Marquee() {
  const items = Array.from({ length: 6 }, () => GENRES).flat();
  return (
    <div className="relative overflow-hidden border-b border-ink/10 py-4" aria-label="Genres we play">
      <div className="flex w-max animate-marquee gap-10">
        {[...items, ...items].map((g, i) => (
          <span
            key={i}
            className="flex items-center gap-3 whitespace-nowrap text-[12px] font-medium uppercase tracking-[0.08em] text-ink/80"
            aria-hidden={i >= items.length}
          >
            <span className="flex h-5 w-5 items-center justify-center rounded-full border border-ink/20 text-ink/50">
              <Asterisk size={10} />
            </span>
            {g}
          </span>
        ))}
      </div>
    </div>
  );
}
