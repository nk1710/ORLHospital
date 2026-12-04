"use client";
// ─────────────────────────────────────────────────────────────
// components/GTMProvider.jsx
//
// Fires a virtual pageview on every Next.js client-side navigation
// and tracks phone (tel:) and WhatsApp (wa.me) CTA clicks globally.
// ─────────────────────────────────────────────────────────────
import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { gtmPageview, GTMEvents } from "@/lib/gtm";

export default function GTMProvider() {
  const pathname = usePathname();
  const prevUrl = useRef(null);

  useEffect(() => {
    const search = typeof window !== "undefined" ? window.location.search : "";
    const url = search ? `${pathname}${search}` : pathname;

    if (url === prevUrl.current) return;
    prevUrl.current = url;

    const timer = setTimeout(() => {
      gtmPageview(url);
    }, 0);

    return () => clearTimeout(timer);
  }, [pathname]);

  useEffect(() => {
    const handleCtaClick = (e) => {
      const anchor = e.target?.closest?.("a");
      if (!anchor) return;
      const href = anchor.getAttribute("href") || "";
      if (href.startsWith("tel:")) {
        GTMEvents.phoneClick(pathname || "/", anchor.getAttribute("aria-label") || "tel_link");
      } else if (href.includes("wa.me/") || href.includes("api.whatsapp.com")) {
        GTMEvents.whatsappClick(pathname || "/");
      }
    };

    document.addEventListener("click", handleCtaClick, true);
    return () => document.removeEventListener("click", handleCtaClick, true);
  }, [pathname]);

  return null;
}
