import Link from "next/link";

export const metadata = {
  title: "Page Not Found (404) | Dr. Dhirendra Singh Kushwah ENT Clinic",
  description:
    "The page you requested could not be found. Explore ENT treatments, clinic locations, or book an appointment with Dr. (Prof.) Dhirendra Singh Kushwah.",
  robots: {
    index: false,
    follow: true,
  },
};

export default function NotFound() {
  return (
    <section className="min-h-[70vh] flex items-center justify-center bg-slate-50 px-4 py-16">
      <div className="max-w-2xl w-full bg-white rounded-3xl border border-slate-200 shadow-sm p-8 sm:p-12 text-center">
        <span className="inline-block px-3.5 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-teal-50 text-teal-800 border border-teal-200 mb-4">
          Error 404 &middot; Page Not Found
        </span>

        <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight mb-3">
          Sorry, we couldn&apos;t find that page
        </h1>

        <p className="text-slate-600 text-base leading-relaxed mb-8">
          The link you followed may be outdated or moved. Use the links below to
          visit our main sections or book an ENT consultation.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3 mb-8">
          <Link
            href="/"
            className="px-6 py-3 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-sm shadow-sm transition-colors"
          >
            Go to Homepage
          </Link>
          <Link
            href="/contact"
            className="px-6 py-3 rounded-xl bg-white border border-slate-300 hover:border-teal-600 hover:text-teal-700 text-slate-800 font-bold text-sm transition-colors"
          >
            Book Appointment
          </Link>
        </div>

        <div className="pt-6 border-t border-slate-100">
          <p className="text-xs font-bold uppercase tracking-wider text-slate-500 mb-3">
            Explore Main Sections
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-sm font-semibold text-teal-700">
            <Link href="/about/drdhirendrasinghkushwah" className="hover:underline">
              About Dr. Kushwah
            </Link>
            <Link href="/specialities" className="hover:underline">
              ENT Specialities
            </Link>
            <Link href="/conditions" className="hover:underline">
              ENT Conditions
            </Link>
            <Link href="/location" className="hover:underline">
              Clinic Locations
            </Link>
            <Link href="/surgery" className="hover:underline">
              Surgery Costs
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
