"use client";

import { useEffect, useRef } from "react";

export default function TravelpayoutsFlightWidget() {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const script = document.createElement("script");
    script.src =
      "https://tpwidg.com/content?currency=usd&trs=620310&shmarker=758295.flystead_flights&locale=en&stops=any&show_hotels=true&powered_by=false&border_radius=0&plain=true&color_button=%2300A991&color_button_text=%23ffffff&promo_id=3414&campaign_id=111";
    script.async = true;
    script.charset = "utf-8";
    container.appendChild(script);

    return () => {
      script.remove();
      container.replaceChildren();
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="travelpayouts-widget"
      aria-label="Flight search"
    />
  );
}
