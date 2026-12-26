"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    atOptions?: {
      key: string;
      format: string;
      height: number;
      width: number;
      params: Record<string, never>;
    };
  }
}

const banners = [
  { key: "d02b71344b925e103d32a3cb0e7972ae", width: 728, height: 90, id: "ll-ad-728x90", className: "hidden xl:flex" },
  { key: "bef10a1ba7dd68fff0121a59a89d144e", width: 468, height: 60, id: "ll-ad-468x60", className: "hidden sm:flex xl:hidden" },
  { key: "183b2dd1d316f0ea4b924cf70c5aeb89", width: 320, height: 50, id: "ll-ad-320x50", className: "flex sm:hidden" },
  { key: "2728cec0f52e5d04284595b751370ee7", width: 300, height: 250, id: "ll-ad-300x250", className: "flex" },
  { key: "f4423f8eda967fb857c54eba4436e680", width: 160, height: 600, id: "ll-ad-160x600", className: "hidden lg:flex" },
  { key: "a7ad72d46b10db17ca530b8952c84a2e", width: 160, height: 300, id: "ll-ad-160x300", className: "hidden sm:flex" },
] as const;

function loadScript(src: string, target: HTMLElement = document.body) {
  return new Promise<void>((resolve) => {
    const script = document.createElement("script");
    script.src = src;
    script.async = true;
    script.onload = () => resolve();
    script.onerror = () => resolve();
    target.appendChild(script);
  });
}

export default function AdsterraAds() {
  useEffect(() => {
    let cancelled = false;

    const run = async () => {
      // Popunder and Social Bar are loaded once on the homepage only.
      await loadScript("https://afders.org/1/bc3c1cc0b5af57ddfd3712a55cc30ae6");
      if (cancelled) return;
      await loadScript("https://bicea.org/14/85cf891f1c08bb2c9ccdc18cd4ac0937");
      if (cancelled) return;

      // Native banner container exists before its loader is executed.
      const nativeTarget = document.getElementById("container-14c6a49422bf7665abd0a7b03bfb2c9e");
      if (nativeTarget) {
        await loadScript("https://bicea.org/21/14c6a49422bf7665abd0a7b03bfb2c9e", nativeTarget);
      }
      if (cancelled) return;

      // Adsterra's banner loader reads the global atOptions during script execution.
      // Load each banner sequentially so one slot cannot overwrite another slot's settings.
      for (const banner of banners) {
        if (cancelled) return;
        const target = document.getElementById(banner.id);
        if (!target) continue;
        window.atOptions = {
          key: banner.key,
          format: "iframe",
          height: banner.height,
          width: banner.width,
          params: {},
        };
        await loadScript(`https://bicea.org/22/${banner.key}`, target);
      }
    };

    void run();
    return () => {
      cancelled = true;
    };
  }, []);

  return (
    <div className="w-full">
      <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-5 px-4 py-5">
        <div className="w-full text-center">
          <p className="mb-2 text-[10px] uppercase tracking-[.22em] text-white/30">Sponsored</p>
          <div className="flex min-h-[50px] items-center justify-center overflow-hidden rounded-xl border border-white/8 bg-white/[.02] p-2">
            <div id="ll-ad-728x90" className="hidden min-h-[90px] w-full items-center justify-center xl:flex" />
            <div id="ll-ad-468x60" className="hidden min-h-[60px] w-full items-center justify-center sm:flex xl:hidden" />
            <div id="ll-ad-320x50" className="flex min-h-[50px] w-full items-center justify-center sm:hidden" />
          </div>
        </div>

        <div className="w-full max-w-5xl rounded-2xl border border-white/8 bg-white/[.018] p-3">
          <p className="mb-2 text-center text-[10px] uppercase tracking-[.2em] text-white/30">Sponsored content</p>
          <div id="container-14c6a49422bf7665abd0a7b03bfb2c9e" className="min-h-[90px] w-full overflow-hidden text-center" />
        </div>

        <div className="flex w-full flex-wrap items-start justify-center gap-5">
          <div className="flex min-h-[250px] w-full max-w-[320px] flex-col items-center rounded-2xl border border-white/8 bg-white/[.018] p-3">
            <p className="mb-2 text-[10px] uppercase tracking-[.2em] text-white/30">Sponsored</p>
            <div id="ll-ad-300x250" className="flex min-h-[250px] w-full items-center justify-center overflow-hidden" />
          </div>
          <div className="hidden min-h-[300px] flex-col items-center rounded-2xl border border-white/8 bg-white/[.018] p-3 sm:flex">
            <p className="mb-2 text-[10px] uppercase tracking-[.2em] text-white/30">Sponsored</p>
            <div id="ll-ad-160x300" className="flex min-h-[300px] w-[160px] items-center justify-center overflow-hidden" />
          </div>
          <div className="hidden min-h-[600px] flex-col items-center rounded-2xl border border-white/8 bg-white/[.018] p-3 lg:flex">
            <p className="mb-2 text-[10px] uppercase tracking-[.2em] text-white/30">Sponsored</p>
            <div id="ll-ad-160x600" className="flex min-h-[600px] w-[160px] items-center justify-center overflow-hidden" />
          </div>
        </div>

        <a
          href="https://arwf.org/4/d34405e42a0105be5c8082a095030eec"
          target="_blank"
          rel="nofollow sponsored noopener noreferrer"
          className="rounded-full border border-white/10 px-4 py-2 text-xs text-white/45 transition hover:border-white/25 hover:text-white/75"
        >
          Sponsored link · Explore offer
        </a>
      </div>
    </div>
  );
}
