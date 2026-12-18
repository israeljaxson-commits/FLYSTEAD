"use client";

import { useEffect, useRef } from "react";

export default function FlightSearchWidget() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container || container.querySelector("script")) return;

    const script = document.createElement("script");
    script.src = "https://tpwidg.com";
    script.async = true;
    script.charset = "utf-8";
    container.appendChild(script);

    return () => {
      script.remove();
    };
  }, []);

  return (
    <div className="w-full max-w-5xl mx-auto my-6">
      <div
        ref={containerRef}
        className="min-h-[160px] w-full rounded-xl bg-white p-4 shadow-lg border border-slate-200"
      />
    </div>
  );
}
