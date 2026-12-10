"use client";

import { useCallback, useEffect, useRef, useState } from "react";

const TONE = { ok: [880, 0.12], already: [440, 0.25], invalid: [220, 0.35], unpaid: [220, 0.35] };

function beep(kind) {
  try {
    const [freq, dur] = TONE[kind] || TONE.invalid;
    const ctx = new (window.AudioContext || window.webkitAudioContext)();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.frequency.value = freq;
    gain.gain.value = 0.15;
    osc.connect(gain).connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + dur);
    osc.onended = () => ctx.close();
  } catch {}
  try {
    navigator.vibrate?.(kind === "ok" ? 80 : [200, 80, 200]);
  } catch {}
}

const timeOf = (iso) => (iso ? new Date(iso).toLocaleTimeString("en-NG", { hour: "numeric", minute: "2-digit", hour12: true, timeZone: "Africa/Lagos" }) : "");

/** Full-screen camera scanner. Every scanned code is checked in straight away. */
export default function Scanner({ onClose, onResult }) {
  const videoRef = useRef(null);
  const canvasRef = useRef(null);
  const streamRef = useRef(null);
  const busyRef = useRef(false);
  const lastRef = useRef({ code: "", at: 0 });
  const resumeRef = useRef(null);
  const [camError, setCamError] = useState("");
  const [result, setResult] = useState(null);
  const [manual, setManual] = useState("");
  const [count, setCount] = useState(0);

  const submit = useCallback(
    async (code) => {
      if (busyRef.current) return;
      busyRef.current = true;
      setResult({ status: "checking", code });
      let r;
      try {
        const res = await fetch("/api/admin/checkin", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ code }),
        });
        r = await res.json().catch(() => ({}));
        if (res.status === 401) r = { status: "error", message: "Signed out. Close the scanner and sign in again." };
        else if (!res.ok) r = { status: "error", message: r.error || "Check-in failed. Try again." };
      } catch {
        r = { status: "error", message: "No connection. Check your data and try again." };
      }
      setResult(r);
      beep(r.status);
      if (r.status === "ok") {
        setCount((c) => c + 1);
        onResult?.(r);
        clearTimeout(resumeRef.current);
        resumeRef.current = setTimeout(next, 1800);
      }
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [onResult]
  );

  function next() {
    clearTimeout(resumeRef.current);
    setResult(null);
    busyRef.current = false;
  }

  useEffect(() => {
    let raf;
    let stopped = false;
    let lastTick = 0;
    let jsQR;

    (async () => {
      jsQR = (await import("jsqr")).default;
      if (!navigator.mediaDevices?.getUserMedia) {
        setCamError("This browser can't open the camera. Type the code below instead.");
        return;
      }
      try {
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: { ideal: "environment" }, width: { ideal: 1280 }, height: { ideal: 720 } },
          audio: false,
        });
        if (stopped) return stream.getTracks().forEach((t) => t.stop());
        streamRef.current = stream;
        const v = videoRef.current;
        v.srcObject = stream;
        await v.play();
        raf = requestAnimationFrame(tick);
      } catch (err) {
        setCamError(
          err?.name === "NotAllowedError"
            ? "Camera access was blocked. Allow camera access for this site in your browser settings, or type the code below."
            : "Couldn't start the camera. Type the code below instead."
        );
      }
    })();

    function tick(now) {
      if (stopped) return;
      raf = requestAnimationFrame(tick);
      const v = videoRef.current;
      if (busyRef.current || !v || v.readyState < 2 || now - lastTick < 120) return;
      lastTick = now;
      const scale = Math.min(1, 640 / v.videoWidth);
      const w = Math.round(v.videoWidth * scale);
      const h = Math.round(v.videoHeight * scale);
      const c = canvasRef.current;
      c.width = w;
      c.height = h;
      const ctx = c.getContext("2d", { willReadFrequently: true });
      ctx.drawImage(v, 0, 0, w, h);
      const found = jsQR(ctx.getImageData(0, 0, w, h).data, w, h, { inversionAttempts: "dontInvert" });
      if (found?.data) {
        const code = found.data.trim();
        const last = lastRef.current;
        if (code === last.code && Date.now() - last.at < 4000) return; // same code still in frame
        lastRef.current = { code, at: Date.now() };
        submit(code);
      }
    }

    return () => {
      stopped = true;
      cancelAnimationFrame(raf);
      clearTimeout(resumeRef.current);
      streamRef.current?.getTracks().forEach((t) => t.stop());
    };
  }, [submit]);

  const tone =
    result?.status === "ok"
      ? "bg-[#10B256] text-white"
      : result?.status === "already"
        ? "bg-[#F5A300] text-ink"
        : result?.status === "checking"
          ? "bg-ink/90 text-white"
          : "bg-[#D92D20] text-white";

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-black text-white">
      <div className="flex items-center justify-between px-4 py-3">
        <div>
          <p className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/50">Door scanner</p>
          <p className="text-[13px] font-medium">{count} checked in this session</p>
        </div>
        <button
          type="button"
          onClick={onClose}
          className="rounded-full bg-white/10 px-4 py-2 text-[11px] font-medium uppercase tracking-[0.14em] hover:bg-white/20"
        >
          Close
        </button>
      </div>

      <div className="relative flex-1 overflow-hidden">
        <video ref={videoRef} playsInline muted className="h-full w-full object-cover" />
        <canvas ref={canvasRef} className="hidden" />
        {!camError ? (
          <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
            <div className="aspect-square w-[68%] max-w-[340px] rounded-[28px] border-[3px] border-lime/90 shadow-[0_0_0_9999px_rgba(0,0,0,0.45)]" />
          </div>
        ) : (
          <div className="absolute inset-0 flex items-center justify-center p-8 text-center text-[14px] text-white/80">{camError}</div>
        )}
        {!camError && !result ? (
          <p className="absolute inset-x-0 bottom-6 text-center text-[12px] text-white/70">Point the camera at a ticket QR code</p>
        ) : null}

        {result ? (
          <button type="button" onClick={result.status === "checking" ? undefined : next} className={`absolute inset-0 flex flex-col items-center justify-center p-8 text-center ${tone}`}>
            {result.status === "checking" ? (
              <p className="font-display text-[28px] font-semibold">Checking…</p>
            ) : result.status === "ok" ? (
              <>
                <p className="font-display text-[44px] font-semibold leading-none">Let them in</p>
                <p className="mt-4 text-[20px] font-medium">{result.name}</p>
                <p className="mt-1 text-[16px] opacity-90">
                  {result.tier} · admits {result.admits}
                </p>
                <p className="mt-3 font-mono text-[13px] opacity-80">{result.code}</p>
              </>
            ) : result.status === "already" ? (
              <>
                <p className="font-display text-[40px] font-semibold leading-none">Already used</p>
                <p className="mt-4 text-[18px] font-medium">Checked in at {timeOf(result.checked_in_at)}</p>
                <p className="mt-1 text-[15px] opacity-90">
                  {result.name} · {result.tier} · admits {result.admits}
                </p>
                <p className="mt-3 font-mono text-[13px] opacity-80">{result.code}</p>
              </>
            ) : result.status === "unpaid" ? (
              <>
                <p className="font-display text-[40px] font-semibold leading-none">Not paid</p>
                <p className="mt-4 text-[16px]">This order was never paid. Don&apos;t admit.</p>
              </>
            ) : result.status === "error" ? (
              <>
                <p className="font-display text-[36px] font-semibold leading-none">Try again</p>
                <p className="mt-4 text-[16px]">{result.message}</p>
              </>
            ) : (
              <>
                <p className="font-display text-[40px] font-semibold leading-none">Invalid ticket</p>
                <p className="mt-4 text-[16px]">This code isn&apos;t a Rave Realm ticket. Don&apos;t admit.</p>
                <p className="mt-3 break-all font-mono text-[12px] opacity-80">{result.code}</p>
              </>
            )}
            {result.status !== "checking" ? (
              <span className="mt-10 rounded-full bg-black/20 px-6 py-3 text-[12px] font-medium uppercase tracking-[0.14em]">
                {result.status === "ok" ? "Next scan in a moment — tap to skip" : "Tap to scan next"}
              </span>
            ) : null}
          </button>
        ) : null}
      </div>

      <form
        className="flex gap-2 px-4 py-3"
        onSubmit={(ev) => {
          ev.preventDefault();
          const v = manual.trim();
          if (!v) return;
          setManual("");
          busyRef.current = false;
          submit(v);
        }}
      >
        <input
          value={manual}
          onChange={(ev) => setManual(ev.target.value.toUpperCase())}
          placeholder="Or type code: RR-XXXXX-XXXXX"
          autoCapitalize="characters"
          autoCorrect="off"
          spellCheck={false}
          className="min-w-0 flex-1 rounded-full bg-white/10 px-4 py-3 font-mono text-[13px] text-white outline-none placeholder:font-body placeholder:text-white/40 focus:bg-white/15"
        />
        <button type="submit" className="rounded-full bg-lime px-5 text-[11px] font-medium uppercase tracking-[0.14em] text-ink">
          Check in
        </button>
      </form>
    </div>
  );
}
