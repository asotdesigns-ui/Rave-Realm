"use client";

import { useState } from "react";
import { Plus, Close } from "./Icons";

export default function FAQ({ items }) {
  const [open, setOpen] = useState(0);
  return (
    <div className="mx-auto mt-12 max-w-[680px] border-t border-ink/10">
      {items.map((f, i) => {
        const isOpen = open === i;
        return (
          <div key={f.q} className="border-b border-ink/10">
            <button
              type="button"
              onClick={() => setOpen(isOpen ? -1 : i)}
              aria-expanded={isOpen}
              className="flex w-full items-center justify-between gap-6 py-5 text-left"
            >
              <span className="text-[15px] font-medium">{f.q}</span>
              <span
                className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full transition-colors ${
                  isOpen ? "bg-lime text-ink" : "bg-cloud text-ink/60"
                }`}
              >
                {isOpen ? <Close size={11} /> : <Plus size={10} />}
              </span>
            </button>
            {isOpen && <p className="max-w-[56ch] pb-6 text-[13px] leading-relaxed text-ink-muted">{f.a}</p>}
          </div>
        );
      })}
    </div>
  );
}
