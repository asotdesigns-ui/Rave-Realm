import { notFound } from "next/navigation";
import QRCode from "qrcode";
import HeroShell from "@/components/HeroShell";
import Button from "@/components/Button";
import Footer from "@/components/Footer";
import { NEXT_EDITION, SITE, formatNaira } from "@/lib/site";
import { settleOrder, REFERENCE_RE } from "@/lib/server/orders";

export const dynamic = "force-dynamic";
export const metadata = { title: "Your tickets", robots: { index: false, follow: false } };

export default async function OrderPage({ params }) {
  const reference = String(params.reference || "");
  if (!REFERENCE_RE.test(reference)) notFound();

  let order;
  try {
    order = await settleOrder(reference);
  } catch (err) {
    console.error(err);
    return <Shell eyebrow="One moment" title="We couldn't load your order." body="Refresh this page in a few seconds. If you paid, your tickets are safe." />;
  }
  if (!order) notFound();

  if (order.status !== "paid") {
    const failed = order.status === "failed";
    return (
      <Shell
        eyebrow={failed ? "Payment failed" : "Payment not received yet"}
        title={failed ? "That payment didn't go through." : "We're still waiting on Paystack."}
        body={
          failed
            ? "No money was taken for this order. You can start a new order on the tickets page."
            : "If you just paid, give it a minute and refresh this page. If you closed the payment window, start a new order."
        }
        cta
      />
    );
  }

  const qrs = await Promise.all(
    order.tickets.map((t) =>
      QRCode.toString(t.code, { type: "svg", margin: 1, errorCorrectionLevel: "M", color: { dark: "#08080A", light: "#FFFFFF" } })
    )
  );
  const e = NEXT_EDITION;
  const isNext = order.edition === e.number;

  return (
    <>
      <HeroShell>
        <div className="container-x pb-14 pt-10 text-center sm:pb-16 sm:pt-14">
          <p className="eyebrow eyebrow-light">Payment confirmed</p>
          <h1 className="display mx-auto mt-5 max-w-[16ch] animate-rise text-[42px] text-white sm:text-[60px]">
            You&apos;re in, <span className="text-lime">{order.buyer_name.split(" ")[0]}.</span>
          </h1>
          <p className="mx-auto mt-6 max-w-[52ch] text-[14px] leading-relaxed text-white/70">
            {order.edition_title || e.name} — Edition {order.edition}
            {isNext ? ` · ${e.dateLabel} · ${e.venue ?? e.area}` : ""}. Show these QR codes at the door. Each one works once.
            {process.env.RESEND_API_KEY ? ` We've also emailed them to ${order.email}.` : " Screenshot them or bookmark this page."}
          </p>
        </div>
      </HeroShell>

      <section className="container-x pt-12 sm:pt-16">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {order.tickets.map((t, i) => (
            <article key={t.code} className="rounded-[18px] border border-ink/10 bg-white p-5">
              <div className="flex items-center justify-between text-[10px] font-medium uppercase tracking-[0.16em] text-ink-muted">
                <span>
                  Ticket {i + 1} of {order.tickets.length}
                </span>
                {t.checked_in_at ? (
                  <span className="rounded-full bg-ink/10 px-2 py-0.5 text-ink/60">Used</span>
                ) : (
                  <span className="rounded-full bg-lime px-2 py-0.5 text-ink">Valid</span>
                )}
              </div>
              <div className="mx-auto mt-4 aspect-square w-full max-w-[260px] [&>svg]:h-full [&>svg]:w-full" dangerouslySetInnerHTML={{ __html: qrs[i] }} />
              <h2 className="mt-4 font-display text-[20px] font-semibold tracking-[-0.02em]">{t.tier_name}</h2>
              <p className="mt-1 text-[12px] text-ink-muted">
                Admits {t.admits} · {order.buyer_name}
              </p>
              <p className="mt-3 font-mono text-[14px] tracking-[0.08em]">{t.code}</p>
            </article>
          ))}
        </div>

        <div className="mt-8 rounded-[18px] bg-cloud p-6 text-[12px] leading-relaxed text-ink/70">
          <p>
            Order <span className="font-mono">{order.reference}</span> · Paid {formatNaira(order.total)} (incl.{" "}
            {formatNaira(order.fee)} booking fee)
          </p>
          <p className="mt-2">
            The exact address goes out by email 48 hours before doors. Strictly 18+. Questions? DM{" "}
            <a className="underline" href={SITE.instagram} target="_blank" rel="noreferrer">
              {SITE.instagramHandle}
            </a>
            .
          </p>
        </div>
      </section>
      <div className="pt-16" />
      <Footer />
    </>
  );
}

function Shell({ eyebrow, title, body, cta }) {
  return (
    <HeroShell className="mb-3">
      <div className="container-x pb-24 pt-14 text-center">
        <p className="eyebrow eyebrow-light">{eyebrow}</p>
        <h1 className="display mx-auto mt-5 max-w-[18ch] text-[38px] text-white sm:text-[56px]">{title}</h1>
        <p className="mx-auto mt-6 max-w-[48ch] text-[14px] leading-relaxed text-white/70">{body}</p>
        {cta ? (
          <div className="mt-10">
            <Button href="/tickets">Back to tickets</Button>
          </div>
        ) : null}
      </div>
    </HeroShell>
  );
}
