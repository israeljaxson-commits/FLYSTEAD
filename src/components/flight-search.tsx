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

type Trip = { originName: string; originCode: string; depart: Date; back: Date };

/** The search box starts from New York (set in Travelpayouts), so cards use it until the visitor changes it. */
const DEFAULT_ORIGIN = { originName: "New York", originCode: "NYC" };

function readOrigin() {
  const input = document.getElementById("tpwl-search")?.shadowRoot?.querySelector<HTMLInputElement>('input[name="origin"]');
  const originCode = input?.parentElement?.textContent?.match(/\b[A-Z]{3}\b/)?.[0];
  const originName = input?.value.split(",")[0].trim();
  return originCode && originName ? { originName, originCode } : DEFAULT_ORIGIN;
}

/** A one-week trip that starts 30 days from today, from the city in the search box. */
export function useSuggestedTrip() {
  const [trip, setTrip] = useState<Trip | null>(null);

  useEffect(() => {
    const update = () => {
      const origin = readOrigin();
      setTrip((current) => {
        const depart = new Date();
        depart.setDate(depart.getDate() + 30);
        const sameDay = current?.depart.toDateString() === depart.toDateString();
        if (current && sameDay && current.originCode === origin.originCode && current.originName === origin.originName) return current;
        const back = new Date(depart);
        back.setDate(back.getDate() + 7);
        return { ...origin, depart, back };
      });
    };
    const first = window.setTimeout(update, 0);
    const timer = window.setInterval(update, 1000);
    return () => { window.clearTimeout(first); window.clearInterval(timer); };
  }, []);

  return trip;
}

export function tripDates({ depart, back }: Trip) {
  const format = (date: Date) => date.toLocaleDateString("en-US", { month: "short", day: "numeric" });
  return `${format(depart)} – ${format(back)}`;
}

export function openTrip({ originCode, depart, back }: Trip, destination: string) {
  const code = (date: Date) => `${String(date.getDate()).padStart(2, "0")}${String(date.getMonth() + 1).padStart(2, "0")}`;
  window.location.assign(`${window.location.origin}/?flightSearch=${originCode}${code(depart)}${destination}${code(back)}1`);
}
