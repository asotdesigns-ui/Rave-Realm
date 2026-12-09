import Link from "next/link";
import { ArrowUpRight } from "./Icons";

const VARIANTS = {
  lime: { btn: "bg-lime text-ink hover:bg-lime-hover", dot: "bg-ink text-lime" },
  dark: { btn: "bg-ink text-white hover:bg-ink-soft", dot: "bg-lime text-ink" },
  light: { btn: "bg-white text-ink hover:bg-cloud", dot: "bg-ink text-white" },
  glass: { btn: "glass text-white hover:bg-white/20", dot: "bg-white text-ink" },
};

/**
 * Pill button with an optional round arrow on the right.
 * Renders a Next <Link> for internal paths, an <a> for external URLs.
 */
export default function Button({
  href = "#",
  children,
  variant = "lime",
  arrow = true,
  size = "md",
  className = "",
  ...rest
}) {
  const v = VARIANTS[variant] ?? VARIANTS.lime;
  const sizing =
    size === "sm"
      ? "py-1 pl-4 text-[11px] " + (arrow ? "pr-1" : "pr-4")
      : "py-1.5 pl-5 text-[12px] " + (arrow ? "pr-1.5" : "pr-5");
  const cls = `group inline-flex items-center gap-3 rounded-full font-medium uppercase tracking-[0.12em] transition-colors duration-200 ${v.btn} ${sizing} ${arrow ? "" : "py-2.5"} ${className}`;

  const inner = (
    <>
      <span>{children}</span>
      {arrow && (
        <span
          className={`flex items-center justify-center rounded-full transition-transform duration-200 group-hover:rotate-45 ${v.dot} ${
            size === "sm" ? "h-7 w-7" : "h-9 w-9"
          }`}
        >
          <ArrowUpRight />
        </span>
      )}
    </>
  );

  const external = /^(https?:|mailto:)/.test(href);
  if (external) {
    return (
      <a href={href} className={cls} target={href.startsWith("http") ? "_blank" : undefined} rel="noreferrer" {...rest}>
        {inner}
      </a>
    );
  }
  return (
    <Link href={href} className={cls} {...rest}>
      {inner}
    </Link>
  );
}
