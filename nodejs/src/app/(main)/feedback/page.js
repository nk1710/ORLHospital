import { SHARE_IMAGES } from "@/lib/seo-image";
import Link from "next/link";
import { ThumbsUp } from "lucide-react";

export async function generateMetadata() {
  const url = "https://www.drdhirendrasinghkushwah.com/feedback";

  return {
    title:
      "Patient Feedback | Dr.(Prof.) Dhirendra Singh Kushwah ENT",
    description:
      "Share your consultation or treatment experience with Dr.(Prof.) Dhirendra Singh Kushwah, or contact the patient care desk with suggestions.",
    keywords: [
      "Dr Dhirendra Singh Kushwah reviews",
      "ENT doctor feedback Delhi",
      "Patient reviews ORL International Hospital",
    ],
    authors: [{ name: "Dr.(Prof.) Dhirendra Singh Kushwah" }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      images: SHARE_IMAGES,
      title: "Patient Feedback | Dr. Dhirendra Singh Kushwah",
      description:
        "Share your consultation or treatment experience with our ENT team.",
      url: url,
      siteName: "Dr.(Prof.) Dhirendra Singh Kushwah - Senior ENT Surgeon",
      type: "website",
      locale: "en_IN",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function FeedbackPage() {
  return (
    <>
      {/* ────────────────── HERO BANNER ────────────────── */}
      <section
        className="relative text-white pt-12 pb-14 px-4 sm:px-6 lg:px-8 border-b border-teal-950"
        style={{
          background: "linear-gradient(135deg, #022c22 0%, #064e3b 40%, #0f766e 85%, #042f2e 100%)",
        }}
      >
        <div className="max-w-7xl mx-auto">
          <nav className="flex items-center gap-2 text-xs text-teal-200 mb-4 font-medium">
            <Link href="/" className="hover:text-white transition">Home</Link>
            <span>/</span>
            <span className="text-white">Patient Feedback</span>
          </nav>

          <div className="max-w-3xl">
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-white leading-tight">
              Patient Feedback
            </h1>

            <p className="mt-3 text-sm sm:text-base text-teal-100 leading-relaxed">
              Share your consultation or surgical experience with <strong className="text-white font-semibold">Dr.(Prof.) Dhirendra Singh Kushwah</strong>.
            </p>
          </div>
        </div>
      </section>

      {/* ────────────────── FEEDBACK ────────────────── */}
      <section className="py-12 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* LEAVE FEEDBACK BOX */}
            <div className="lg:col-span-8 lg:col-start-3 bg-white rounded-2xl border border-slate-200 p-6 shadow-sm">
              <h3 className="text-lg font-bold text-slate-900">Share Your Experience</h3>
              <p className="text-xs text-slate-500 mt-1">
                Your feedback helps us continuously elevate our surgical precision and patient care.
              </p>

              <div className="mt-6 space-y-4">
                <div className="p-4 rounded-xl bg-teal-50 border border-teal-100 text-xs text-teal-800 space-y-2">
                  <p className="font-bold flex items-center gap-1.5 text-teal-900">
                    <ThumbsUp className="w-4 h-4 text-teal-600" />
                    <span>Review Directly on Google</span>
                  </p>
                  <p className="text-slate-600 leading-relaxed">
                    If you had a positive experience at ORL International Group of Hospitals or our CR Park/Arjun Nagar clinics, please take a moment to leave a review on Google Maps.
                  </p>
                  <a
                    href="https://maps.google.com/?q=ORL+International+Group+of+Hospitals+Jasola+Vihar+New+Delhi"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex items-center justify-center w-full py-2.5 px-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-lg transition"
                  >
                    Write a Google Review
                  </a>
                </div>

                <div className="pt-4 border-t border-slate-100">
                  <p className="text-xs font-bold text-slate-700 mb-2">Patient Care Ombudsman Desk:</p>
                  <p className="text-xs text-slate-500 leading-relaxed">
                    If you have suggestions, clinical feedback, or need immediate assistance regarding your ongoing care:
                  </p>
                  <div className="mt-3 space-y-1.5 text-xs text-slate-700">
                    <p><strong>Email:</strong> drdhirendrasinghent@gmail.com</p>
                    <p><strong>Phone:</strong> +91-9311449825</p>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </section>
    </>
  );
}
