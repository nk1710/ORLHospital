import Link from "next/link";
import ClinicalBreadcrumbs from "@/components/ui/ClinicalBreadcrumbs";
import SurgeryCostForm from "@/components/ui/SurgeryCostForm";
import SurgeryFaqSection from "@/components/ui/SurgeryFaqSection";
import styles from "./SurgeryPage.module.css";
import { Phone, MessageCircle, Stethoscope, Home, CalendarDays, ShieldCheck, Scissors, Activity, GraduationCap } from "lucide-react";
import ConsultSection from "@/components/seo/ConsultSection";

const COST_TOPICS = {
  "/specialities/tympanoplasty-surgery": "costTympanoplasty",
  "/specialities/nose-sinus-rhinology": "costSinus",
  "/specialities/septoplasty": "costSeptoplasty",
  "/specialities/tonsillectomy-surgery": "costTonsil",
  "/specialities/cochlear-hearing-implants": "costCochlear",
};

const SITE = "https://www.drdhirendrasinghkushwah.com";
const CARD_ICONS = { problem: Activity, method: Scissors, detail: Stethoscope, stay: Home, recovery: CalendarDays, insurance: ShieldCheck };

// Layout for the pages under /surgery. Each page passes its own content, so
// the five pages stay the same shape and only the facts differ.
export default function SurgeryCostPage({
  path,
  name,
  heading,
  intro,
  cards,
  costIntro,
  costFactors,
  video,
  steps,
  recovery,
  risks,
  faqs,
  details,
}) {
  const whatsappUrl =
    "https://wa.me/919311449825?text=" +
    encodeURIComponent(`Hello, I would like to ask about the cost of ${name} with Dr. D.S. Kushwah.`);

  const schema = {
    "@context": "https://schema.org",
    "@type": "MedicalWebPage",
    url: SITE + path,
    name: heading,
    description: intro,
    about: { "@type": "MedicalProcedure", name },
    publisher: { "@type": "Physician", name: "Dr. (Prof.) Dhirendra Singh Kushwah", telephone: "+91-9311449825" },
  };

  const contactButtons = (
    <div className={styles.buttons}>
      <a href="tel:+919311449825" className="inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-semibold px-6 py-3 rounded-xl transition">
        <Phone className="w-4 h-4" /> Call +91-9311449825
      </a>
      <a href={whatsappUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white border border-teal-700 text-teal-800 hover:bg-teal-50 font-semibold px-6 py-3 rounded-xl transition">
        <MessageCircle className="w-4 h-4" /> Ask on WhatsApp
      </a>
    </div>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main className={styles.page}>
        <ClinicalBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Surgeries", href: "/surgery" },
            { label: name, href: path },
          ]}
        />

        <section className={styles.hero}>
          <div className={styles.stack}>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">{heading}</h1>
            <p className="text-slate-700 leading-relaxed text-base md:text-lg">{intro}</p>
            <p className="text-slate-700 text-sm">Dr. (Prof.) Dhirendra Singh Kushwah, MBBS, MS (ENT)</p>
            {contactButtons}
          </div>
          <div id="callback" className={styles.formBox}>
            <SurgeryCostForm procedureName={name} />
          </div>
        </section>

        <section aria-labelledby="glance" className={styles.stack}>
          <h2 id="glance" className="text-2xl font-bold text-slate-900">At a glance</h2>
          <ul className={styles.cards}>
            {cards.map(({ type, label, value }) => {
              const Icon = CARD_ICONS[type];
              return (
                <li key={label} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                  <Icon className="w-6 h-6 shrink-0 text-teal-700" aria-hidden="true" />
                  <div>
                    <div className="text-sm text-slate-600">{label}</div>
                    <div className="font-semibold text-slate-900 leading-snug mt-0.5">{value}</div>
                  </div>
                </li>
              );
            })}
          </ul>
        </section>

        <section aria-labelledby="cost" className={styles.stack}>
          <h2 id="cost" className="text-2xl font-bold text-slate-900">What decides the cost?</h2>
          <p className={`${styles.measure} text-slate-700 leading-relaxed`}>{costIntro}</p>
          <dl className={styles.cards}>
            {costFactors.map(({ title, text }) => (
              <div key={title} className="rounded-2xl bg-slate-50 p-5">
                <dt className="font-semibold text-slate-900">{title}</dt>
                <dd className="text-slate-700 leading-relaxed mt-1">{text}</dd>
              </div>
            ))}
          </dl>
        </section>

        <section aria-labelledby="how" className={styles.two}>
          <figure>
            <video
              className={styles.media}
              src={`/videos/surgery/${video.file}.mp4`}
              poster={`/videos/surgery/${video.file}.webp`}
              controls muted playsInline preload="none"
              aria-label={`Animation: ${video.description}`}
            />
            <figcaption className={styles.caption}>AI-generated animation, simplified and for education only.</figcaption>
          </figure>
          <div className={styles.stack}>
            <h2 id="how" className="text-2xl font-bold text-slate-900">How the surgery is done</h2>
            <ol className={`${styles.list} ${styles.numbered} text-slate-700`}>
              {steps.map((s) => <li key={s}>{s}</li>)}
            </ol>
            <p>
              <Link href={details.href} className="underline text-teal-800 font-medium">{details.label}</Link>
            </p>
          </div>
        </section>

        <section className={styles.two}>
          <div className={styles.stack}>
            <h2 className="text-2xl font-bold text-slate-900">Recovery</h2>
            {recovery.map((p) => <p key={p} className="text-slate-700 leading-relaxed">{p}</p>)}
          </div>
          <div className={styles.stack}>
            <h2 className="text-2xl font-bold text-slate-900">Possible risks</h2>
            <ul className={`${styles.list} text-slate-700`}>
              {risks.map((r) => <li key={r}>{r}</li>)}
            </ul>
            <p className="text-slate-700 leading-relaxed">The doctor will explain which risks apply to you.</p>
          </div>
        </section>

        <section className="flex flex-col sm:flex-row gap-5 rounded-2xl border border-slate-200 bg-white p-6">
          <GraduationCap className="w-8 h-8 shrink-0 text-teal-700" aria-hidden="true" />
          <div className={styles.stack} style={{ gap: 6 }}>
            <h2 className="text-xl font-bold text-slate-900">Dr. (Prof.) Dhirendra Singh Kushwah</h2>
            <p className="text-slate-700">MBBS, Jiwaji University (1999). MS (ENT), Rani Durgawati University, Jabalpur (2005).</p>
            <p className="text-slate-700">Registered with the Delhi Medical Council.</p>
            <Link href="/about/drdhirendrasinghkushwah" className="inline-block underline text-teal-800 font-medium">
              Read the full profile
            </Link>
          </div>
        </section>

        <SurgeryFaqSection faqs={faqs} />

        <section className={`${styles.hero} ${styles.closing}`}>
          <h2 className="text-2xl font-bold text-slate-900">Ask for your cost estimate</h2>
          <p className={`${styles.measure} text-slate-700`}>
            Send your reports on WhatsApp, call us, or{" "}
            <a href="#callback" className="underline text-teal-800 font-medium">request a callback</a>.
          </p>
          {contactButtons}
        </section>
      </main>
    <ConsultSection topic={COST_TOPICS[details.href]} />
    </>
  );
}
