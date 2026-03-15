import { useEffect, useRef } from "react";
import { useLocation } from "react-router-dom";

interface AdUnitProps {
  slotId: string;
  format?: "auto" | "fluid" | "rectangle";
  responsive?: boolean;
  className?: string;
}

export function AdUnit({
  slotId,
  format = "auto",
  responsive = true,
  className = "",
}: AdUnitProps) {
  const location = useLocation();
  const isShareRoute = location.pathname.startsWith("/share/");
  const isEnabled = import.meta.env.VITE_ADSENSE_ENABLED === "true";
  const clientId = import.meta.env.VITE_ADSENSE_CLIENT;
  const adRef = useRef<HTMLModElement>(null);

  useEffect(() => {
    if (isShareRoute || !isEnabled || !clientId) return;

    try {
      // @ts-ignore
      (window.adsbygoogle = window.adsbygoogle || []).push({});
    } catch (err) {
      console.error("AdSense error:", err);
    }
  }, [isShareRoute, isEnabled, clientId]);

  if (isShareRoute || !isEnabled || !clientId) {
    return null; // Block ads on /share/* routes or if disabled
  }

  return (
    <div className={`overflow-hidden ${className}`}>
      <ins
        ref={adRef}
        className="adsbygoogle block"
        data-ad-client={clientId}
        data-ad-slot={slotId}
        data-ad-format={format}
        data-full-width-responsive={responsive ? "true" : "false"}
      />
    </div>
  );
}
