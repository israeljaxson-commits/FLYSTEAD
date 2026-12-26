"use client";

import { useEffect, useRef, useState } from "react";

const SCRIPT_ID = "tpwl-main";
const SCRIPT_URL = "https://tpwidg.com/wl_web/main.js?wl_id=26056";

/**
 * Travelpayouts fills #tpwl-search and #tpwl-tickets once, when its script first runs.
 * So the script is loaded here, only after those elements exist, instead of on every page.
 */
export function FlightSearch() {
  const boxRef = useRef<HTMLDivElement>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    const box = boxRef.current;
    if (!box || box.shadowRoot) return;

    const existing = document.getElementById(SCRIPT_ID);
    if (existing?.dataset.loaded) {
      // The page was rebuilt after the script ran, so it can't fill the new box. Start fresh.
      window.location.reload();
      return;
    }

    if (!existing) {
      const script = document.createElement("script");
      script.id = SCRIPT_ID;
      script.type = "module";
      script.async = true;
      script.src = SCRIPT_URL;
      script.onload = () => { script.dataset.loaded = "true"; };
      script.onerror = () => { script.remove(); setFailed(true); };
      document.head.appendChild(script);
    }

    const timer = window.setInterval(() => {
      if (box.shadowRoot) { setFailed(false); window.clearInterval(timer); }
    }, 500);
    const timeout = window.setTimeout(() => { if (!box.shadowRoot) setFailed(true); }, 12000);
    return () => { window.clearInterval(timer); window.clearTimeout(timeout); };
  }, []);

  return (
    <>
      <div ref={boxRef} id="tpwl-search" className="tpwl-search" aria-label="Flight search" />
      {failed && (
        <div className="search-failed" role="alert">
          <p>The flight search didn&apos;t load. An ad blocker or a slow connection may be stopping it.</p>
          <button type="button" onClick={() => window.location.reload()}>Try again</button>
        </div>
      )}
    </>
  );
}

/** Shows results, and moves the page down to them after each new search. */
export function FlightResults() {
  const ref = useRef<HTMLDivElement>(null);
  const lastSearch = useRef("");

  useEffect(() => {
    const results = ref.current;
    if (!results) return;
    const observer = new ResizeObserver(() => {
      const search = new URLSearchParams(window.location.search).get("flightSearch") ?? "";
      if (!search || search === lastSearch.current || results.offsetHeight < 120) return;
      lastSearch.current = search;
      results.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    observer.observe(results);
    return () => observer.disconnect();
  }, []);

  return <div ref={ref} id="tpwl-tickets" className="tpwl-tickets" aria-label="Flight results" />;
}

/** Opens results for a one-week trip that starts 30 days from now, from the city already in the search box. */
export function searchCity(destination: string) {
  const box = document.getElementById("tpwl-search");
  const origin = box?.shadowRoot
    ?.querySelector('input[name="origin"]')
    ?.parentElement?.textContent?.match(/\b[A-Z]{3}\b/)?.[0];

  if (!origin || origin === destination) {
    // We don't know where the visitor is leaving from, so ask them in the search box.
    document.getElementById("top")?.scrollIntoView({ behavior: "smooth" });
    box?.shadowRoot?.querySelector<HTMLInputElement>('input[name="origin"]')?.focus({ preventScroll: true });
    return;
  }

  const day = (offset: number) => {
    const date = new Date();
    date.setDate(date.getDate() + offset);
    return `${String(date.getDate()).padStart(2, "0")}${String(date.getMonth() + 1).padStart(2, "0")}`;
  };
  window.location.assign(`/?flightSearch=${origin}${day(30)}${destination}${day(37)}1`);
}
