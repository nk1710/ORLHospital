"use client";

import { useState } from "react";
import { Phone, CheckCircle2 } from "lucide-react";
import { normalizeIndianPhone, isValidIndianPhone } from "@/lib/phone";
import { GTMEvents } from "@/lib/gtm";

// Two-field "get cost estimate" callback form used on the surgery cost pages.
// Posts to the public /api/quick-callback endpoint with the procedure as the concern.
export default function SurgeryCostForm({ procedureName = "ENT Surgery" }) {
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }
    const sanitized = normalizeIndianPhone(phone);
    if (!isValidIndianPhone(sanitized)) {
      setError("Please enter a valid 10-digit mobile number.");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch("/api/quick-callback", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          phone: sanitized,
          concern: `${procedureName} - Cost Estimate`,
          pageUrl: window.location.href,
        }),
      });
      const data = await res.json();
      if (data.success) {
        GTMEvents.formSubmit("surgery_cost_page", procedureName, "Surgery");
        setDone(true);
      } else {
        const msg = data.message || "Something went wrong. Please call +91-9311449825.";
        setError(msg);
        GTMEvents.formError("surgery_cost_page", msg);
      }
    } catch {
      const msg = "Network error. Please call +91-9311449825.";
      setError(msg);
      GTMEvents.formError("surgery_cost_page", msg);
    } finally {
      setLoading(false);
    }
  };

  if (done) {
    return (
      <div
        className="rounded-xl p-4 text-center"
        style={{ backgroundColor: "rgba(16, 185, 129, 0.12)", border: "1px solid rgba(52, 211, 153, 0.4)" }}
      >
        <CheckCircle2 className="h-7 w-7 mx-auto" style={{ color: "#34d399" }} />
        <p className="mt-2 text-sm font-bold" style={{ color: "#ffffff" }}>
          Request received!
        </p>
        <p className="mt-1 text-xs" style={{ color: "#cbd5e1" }}>
          Our surgery desk will call you within 10&ndash;15 minutes with the cost estimate.
        </p>
      </div>
    );
  }

  const inputStyle = {
    backgroundColor: "rgba(255, 255, 255, 0.95)",
    color: "#0f172a",
    border: "1px solid rgba(45, 212, 191, 0.4)",
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-2.5 text-left" noValidate>
      <div className="text-sm font-bold text-center" style={{ color: "#ffffff" }}>
        Get the exact cost &mdash; free callback
      </div>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        aria-label="Your name"
        autoComplete="name"
        className="w-full rounded-xl px-4 py-3 text-sm outline-none"
        style={inputStyle}
      />
      <input
        type="tel"
        value={phone}
        onChange={(e) => setPhone(e.target.value)}
        placeholder="10-digit mobile number"
        aria-label="Mobile number"
        autoComplete="tel"
        inputMode="numeric"
        maxLength={16}
        className="w-full rounded-xl px-4 py-3 text-sm outline-none"
        style={inputStyle}
      />
      {error && (
        <p className="text-xs font-semibold" style={{ color: "#fca5a5" }} role="alert">
          {error}
        </p>
      )}
      <button
        type="submit"
        disabled={loading}
        className="w-full flex items-center justify-center gap-2 rounded-xl px-5 py-3.5 text-sm font-extrabold transition hover:opacity-95 cursor-pointer"
        style={{
          background: "linear-gradient(135deg, #2dd4bf 0%, #0d9488 100%)",
          color: "#022c22",
          opacity: loading ? 0.7 : 1,
        }}
      >
        <Phone className="h-4 w-4" />
        <span>{loading ? "Sending..." : "Call Me Back With Cost"}</span>
      </button>
      <p className="text-[10px] text-center" style={{ color: "#94a3b8" }}>
        🔒 Your number is only used to call you about your treatment.
      </p>
    </form>
  );
}
