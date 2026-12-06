import { MessageCircle, Phone } from "lucide-react";

// Closing call-to-action for the end of surgery cost pages, so a visitor who
// has read everything has a clear next step.
export default function SurgeryBottomCTA({ procedureName = "ENT Surgery" }) {
  const whatsappText = encodeURIComponent(
    `Hello Dr. Kushwah, I have read about ${procedureName} on your website. I would like to know the cost and share my reports.`
  );

  return (
    <div
      className="my-12 rounded-3xl p-8 sm:p-10 text-center"
      style={{ background: "linear-gradient(135deg, #0f766e 0%, #065f46 100%)", color: "#ffffff" }}
    >
      <h2 className="text-2xl sm:text-3xl font-extrabold" style={{ color: "#ffffff" }}>
        Still have questions about {procedureName}?
      </h2>
      <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base" style={{ color: "#ccfbf1" }}>
        Send your reports on WhatsApp or call the surgery desk. Dr. (Prof.) Dhirendra Singh Kushwah&apos;s team will
        explain whether surgery is needed, the exact cost, and your insurance coverage.
      </p>
      <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
        <a
          href={`https://wa.me/919311449825?text=${whatsappText}`}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition hover:opacity-95"
          style={{ backgroundColor: "#22c55e", color: "#ffffff" }}
        >
          <MessageCircle className="h-4 w-4" />
          <span>WhatsApp Your Reports</span>
        </a>
        <a
          href="tel:+919311449825"
          aria-label="cost_page_bottom_cta"
          className="inline-flex items-center justify-center gap-2 rounded-xl px-6 py-3.5 text-sm font-bold transition hover:opacity-95"
          style={{ backgroundColor: "#ffffff", color: "#065f46" }}
        >
          <Phone className="h-4 w-4" />
          <span>Call +91 9311449825</span>
        </a>
      </div>
    </div>
  );
}
