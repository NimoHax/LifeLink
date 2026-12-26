"use client";

import { useEffect, useRef } from "react";

type BannerSize = "468x60" | "300x250" | "160x600" | "160x300" | "320x50" | "728x90";

const banners: Record<BannerSize, { key: string; width: number; height: number }> = {
  "468x60": { key: "bef10a1ba7dd68fff0121a59a89d144e", width: 468, height: 60 },
  "300x250": { key: "2728cec0f52e5d04284595b751370ee7", width: 300, height: 250 },
  "160x600": { key: "f4423f8eda967fb857c54eba4436e680", width: 160, height: 600 },
  "160x300": { key: "a7ad72d46b10db17ca530b8952c84a2e", width: 160, height: 300 },
  "320x50": { key: "183b2dd1d316f0ea4b924cf70c5aeb89", width: 320, height: 50 },
  "728x90": { key: "d02b71344b925e103d32a3cb0e7972ae", width: 728, height: 90 },
};

function AdLabel() {
  return <span className="mb-2 block text-center text-[10px] font-medium uppercase tracking-[.18em] text-white/35">Advertisement</span>;
}

export function AdBanner({ size, className = "" }: { size: BannerSize; className?: string }) {
  const mount = useRef<HTMLDivElement>(null);
  const config = banners[size];

  useEffect(() => {
    const node = mount.current;
    if (!node) return;
    node.innerHTML = "";
    const w = window as typeof window & { atOptions?: Record<string, unknown> };
    w.atOptions = {
      key: config.key,
      format: "iframe",
      height: config.height,
      width: config.width,
      params: {},
    };
    const script = document.createElement("script");
    script.async = false;
    script.dataset.cfasync = "false";
    script.src = `https://bicea.org/22/${config.key}`;
    node.appendChild(script);
    return () => { node.innerHTML = ""; };
  }, [config.key, config.height, config.width]);

  return (
    <aside className={`ad-unit mx-auto w-full ${className}`} aria-label="Advertisement">
      <AdLabel />
      <div ref={mount} className="mx-auto flex min-h-[50px] max-w-full items-center justify-center overflow-hidden" style={{ minHeight: config.height }} />
    </aside>
  );
}

export function NativeAd({ className = "" }: { className?: string }) {
  const mount = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const node = mount.current;
    if (!node) return;
    node.innerHTML = '<div id="container-14c6a49422bf7665abd0a7b03bfb2c9e"></div>';
    const script = document.createElement("script");
    script.async = false;
    script.fetchPriority = "high";
    script.dataset.cfasync = "false";
    script.src = "https://bicea.org/21/14c6a49422bf7665abd0a7b03bfb2c9e";
    node.prepend(script);
    return () => { node.innerHTML = ""; };
  }, []);
  return <aside className={`ad-unit mx-auto w-full ${className}`} aria-label="Advertisement"><AdLabel /><div ref={mount} className="min-h-[90px]" /></aside>;
}

export function SmartlinkAd() {
  return (
    <aside className="mx-auto my-8 max-w-7xl px-5" aria-label="Sponsored link">
      <div className="flex flex-col items-start justify-between gap-3 rounded-2xl border border-white/10 bg-white/[.025] p-5 sm:flex-row sm:items-center">
        <div><span className="text-[10px] font-semibold uppercase tracking-[.18em] text-white/35">Sponsored</span><p className="mt-1 text-sm text-white/65">Discover a partner offer</p></div>
        <a href="https://arwf.org/4/d34405e42a0105be5c8082a095030eec" target="_blank" rel="sponsored nofollow noopener" className="rounded-xl border border-white/15 px-4 py-2 text-xs font-medium text-white/75 transition hover:bg-white/10">Visit offer ↗</a>
      </div>
    </aside>
  );
}
