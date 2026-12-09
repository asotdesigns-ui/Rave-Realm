"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { NAV, SITE } from "@/lib/site";
import { Logo, Menu, Close } from "./Icons";
import Button from "./Button";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <header className="relative z-40">
      <div className="container-x flex items-center justify-between py-6">
        <Link href="/" className="flex items-center gap-2.5 text-white">
          <Logo />
          <span className="font-display text-[17px] font-semibold tracking-[-0.02em]">{SITE.name}</span>
        </Link>

        <nav className="hidden items-center gap-9 md:flex" aria-label="Main">
          {NAV.map((item) => {
            const active = pathname === item.href;
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[11px] font-medium uppercase tracking-[0.16em] transition-colors ${
                  active ? "text-lime" : "text-white/70 hover:text-white"
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden md:block">
          <Button href="/tickets" size="sm" arrow={false} className="!py-1.5">
            Buy Tickets
          </Button>
        </div>

        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className="glass flex h-10 w-10 items-center justify-center rounded-full text-white md:hidden"
          aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"}
        >
          {open ? <Close /> : <Menu />}
        </button>
      </div>

      {open && (
        <div className="container-x pb-6 md:hidden">
          <nav className="glass flex flex-col gap-1 rounded-3xl p-3" aria-label="Mobile">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={`rounded-2xl px-4 py-3 text-[12px] font-medium uppercase tracking-[0.16em] ${
                  pathname === item.href ? "bg-white/10 text-lime" : "text-white/80"
                }`}
              >
                {item.label}
              </Link>
            ))}
            <Button href="/tickets" className="mt-2 justify-between">
              Buy Tickets
            </Button>
          </nav>
        </div>
      )}
    </header>
  );
}
