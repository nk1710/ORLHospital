import { SHARE_IMAGES } from "@/lib/seo-image";
import ConsultSection from "@/components/seo/ConsultSection";
import ChoosingDoctor from "@/components/seo/ChoosingDoctor";
import Link from "next/link";
import styles from "@/components/ui/SurgeryPage.module.css";
import ClinicalBreadcrumbs from "@/components/ui/ClinicalBreadcrumbs";
import SurgeryCostForm from "@/components/ui/SurgeryCostForm";
import SurgeryFaqSection from "@/components/ui/SurgeryFaqSection";
import { buildSurgicalProcedureGraph } from "@/lib/surgicalSchema";
import { Phone, MessageCircle, Wind, Stethoscope, Home, CalendarDays, ShieldCheck, Scissors, GraduationCap } from "lucide-react";

const WHATSAPP_URL =
  "https://wa.me/919311449825?text=" +
  encodeURIComponent("Hello, I would like to ask about septoplasty (DNS surgery) with Dr. D.S. Kushwah.");

const cards = [
  { icon: Wind, label: "Problem treated", value: "Deviated nasal septum (DNS) with a blocked nose" },
  { icon: Scissors, label: "Method", value: "Endoscopic, through the nostrils, no cut on the face" },
  { icon: Stethoscope, label: "Nasal packing", value: "Packless technique, held with dissolvable stitches" },
  { icon: Home, label: "Hospital stay", value: "Usually same-day discharge" },
  { icon: CalendarDays, label: "Recovery", value: "About 1 to 2 weeks" },
  { icon: ShieldCheck, label: "Insurance", value: "Cashless claim support, as per your policy" },
];

const symptoms = [
  "Difficulty breathing through one or both nostrils",
  "Nose blocked most of the time",
  "Snoring or noisy breathing",
  "Repeated sinus infections",
  "Frequent nosebleeds",
  "Reduced sense of smell",
];

const risks = [
  "Bleeding or infection",
  "Crusting and a stuffy nose for some days",
  "Blood collecting under the lining (septal haematoma)",
  "A small hole in the septum (perforation)",
  "Temporary numbness of the upper front teeth",
  "Blockage that continues or comes back",
];

const faqs = [
  { q: "Does everyone with a deviated septum need surgery?", a: "No. Many people have a slightly bent septum and no trouble. Surgery is considered when it blocks breathing or causes repeated problems and medicines have not helped enough." },
  { q: "Will septoplasty change the shape of my nose?", a: "No. Septoplasty works on the wall inside the nose. Changing the outer shape is a different operation called rhinoplasty." },
  { q: "What does packless septoplasty mean?", a: "The septum is held in place with dissolvable stitches instead of long gauze packs inside the nostrils. In some cases the surgeon may still need a small pack or splint." },
  { q: "What tests are needed before the surgery?", a: "The doctor examines the nose with an endoscope. A CT scan of the nose and sinuses and routine blood tests may also be advised." },
  { q: "Can I use health insurance?", a: "The hospital desk helps with cashless claims and reimbursement. Approval depends on your policy and insurer." },
];

export async function generateMetadata() {
  const url = "https://www.drdhirendrasinghkushwah.com/specialities/septoplasty";

  return {
    title:
      "Septoplasty (DNS) Surgery in Delhi | Dr. D.S. Kushwah",

    description:
      "Packless septoplasty corrects a deviated nasal septum (DNS) that blocks breathing. Read about symptoms and surgery with Dr. D.S. Kushwah, ENT, Delhi.",

    keywords: [
      "Septoplasty surgery Delhi",
      "Deviated septum treatment India",
      "DNS surgery Delhi",
      "Nasal blockage treatment",
      "Breathing problem nose treatment",
      "ENT surgeon in Delhi",
      "Nose surgery specialist",
      "Dr Dhirendra Singh Kushwah",
    ],

    authors: [{ name: "Dr. Dhirendra Singh Kushwah" }],

    alternates: {
      canonical: url,
    },

    openGraph: {
      images: SHARE_IMAGES,
      title:
        "Septoplasty (DNS) Surgery in Delhi | Dr. D.S. Kushwah",
      description:
        "Advanced septoplasty surgery for deviated septum and nasal blockage by Dr. Dhirendra Singh Kushwah.",
      url: url,
      siteName: "Dr. Dhirendra Singh Kushwah",
      type: "article",
      locale: "en_IN",
    },

    twitter: {
      card: "summary_large_image",
      title:
        "Septoplasty (DNS) Surgery in Delhi | Dr. D.S. Kushwah",
      description:
        "Safe and effective surgery for deviated septum and breathing improvement.",
    },

    robots: {
      index: true,
      follow: true,
    },

    category: "healthcare",
  }
}

export default async function DepartmentPage() {
  const schemaData = buildSurgicalProcedureGraph({
    pageUrl: "https://www.drdhirendrasinghkushwah.com/specialities/septoplasty",
    pageName: "Septoplasty (DNS) Surgery in Delhi | Dr. D.S. Kushwah",
    pageDesc: "What septoplasty is, when it is needed, how it is done, recovery and possible risks.",
    procedureName: "Septoplasty (Packless Deviated Septum Surgery)",
    alternateNames: ["Deviated Nasal Septum Surgery", "DNS Surgery", "Packless Septoplasty"],
    bodyLocation: "Nasal Septum",
    procedureDesc: "Septoplasty is surgery to straighten a deviated nasal septum so that air can pass through both sides of the nose.",
    indications: symptoms,
    preparation: "Nasal endoscopy, and a CT scan where advised.",
    followup: "Usually same-day discharge with a follow-up visit at about one week.",
  });

  const contactButtons = (
    <div className={styles.buttons}>
      <a href="tel:+919311449825" className="inline-flex items-center justify-center gap-2 bg-teal-700 hover:bg-teal-800 text-white font-semibold px-6 py-3 rounded-xl transition">
        <Phone className="w-4 h-4" /> Call +91-9311449825
      </a>
      <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center gap-2 bg-white border border-teal-700 text-teal-800 hover:bg-teal-50 font-semibold px-6 py-3 rounded-xl transition">
        <MessageCircle className="w-4 h-4" /> Ask on WhatsApp
      </a>
    </div>
  );

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }} />
      <main className={styles.page}>
        <ClinicalBreadcrumbs
          items={[
            { label: "Home", href: "/" },
            { label: "Specialities & Surgeries", href: "/specialities" },
            { label: "Septoplasty Surgery", href: "/specialities/septoplasty" },
          ]}
        />

        {/* 1. Name, contact and callback form */}
        <section className={styles.hero}>
          <div className={styles.stack}>
            <h1 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
              Septoplasty (DNS) Surgery in Delhi
            </h1>
            <p className="text-slate-700 leading-relaxed text-base md:text-lg">
              Septoplasty straightens a bent wall inside the nose so that air can pass through both sides. It does not
              change the outer shape of your nose.
            </p>
            <p className="text-slate-700 text-sm">
              Dr. (Prof.) Dhirendra Singh Kushwah, MBBS, MS (ENT)
            </p>
            {contactButtons}
          </div>
          <div id="callback" className={styles.formBox}>
            <SurgeryCostForm procedureName="Septoplasty (DNS Surgery)" />
          </div>
        </section>

        {/* 2. Cards */}
        <section aria-labelledby="glance" className={styles.stack}>
          <h2 id="glance" className="text-2xl font-bold text-slate-900">Septoplasty at a glance</h2>
          <ul className={styles.cards}>
            {cards.map(({ icon: Icon, label, value }) => (
              <li key={label} className="flex gap-4 rounded-2xl border border-slate-200 bg-white p-5">
                <Icon className="w-6 h-6 shrink-0 text-teal-700" aria-hidden="true" />
                <div>
                  <div className="text-sm text-slate-600">{label}</div>
                  <div className="font-semibold text-slate-900 leading-snug mt-0.5">{value}</div>
                </div>
              </li>
            ))}
          </ul>
        </section>

        {/* 3. About */}
        <section className={styles.two}>
          <div className={styles.stack}>
            <h2 className="text-2xl font-bold text-slate-900">What is septoplasty?</h2>
            <p className="text-slate-700 leading-relaxed">
              The septum is the thin wall of cartilage and bone between your two nostrils. When it is bent to one side,
              that side becomes narrow and air cannot pass easily. This is called a deviated nasal septum, or DNS.
            </p>
            <p className="text-slate-700 leading-relaxed">
              During septoplasty the surgeon works through the nostrils, reshapes the bent part and moves it back to the
              centre. Dissolvable stitches hold it in place while it heals.
            </p>
          </div>
          <div className={styles.stack}>
            <h2 className="text-2xl font-bold text-slate-900">When might you need it?</h2>
            <ul className={`${styles.list} text-slate-700`}>
              {symptoms.map((s) => <li key={s}>{s}</li>)}
            </ul>
            <p className="text-slate-700 leading-relaxed">
              These symptoms can have other causes, such as allergy. An ENT examination is needed first.
            </p>
          </div>
        </section>

        {/* 4. Animation */}
        <section className={styles.stack} aria-labelledby="videos">
          <h2 id="videos" className="text-2xl font-bold text-slate-900">See how it works</h2>
          <figure className={styles.single}>
            <video
              className={styles.media}
              src="/videos/surgery/septoplasty-animation.mp4"
              poster="/videos/surgery/septoplasty-animation.webp"
              controls muted playsInline preload="none"
              aria-label="Animation: a bent septum is straightened and air flows through both sides of the nose"
            />
            <figcaption className={styles.caption}>
              Animation of the septum being straightened. AI-generated, simplified and for education only.
            </figcaption>
          </figure>
        </section>

        {/* Recovery and risks */}
        <section className={styles.two}>
          <div className={styles.stack}>
            <h2 className="text-2xl font-bold text-slate-900">Recovery</h2>
            <p className="text-slate-700 leading-relaxed">
              Most patients go home the same day and come back for a check at about one week. A stuffy nose and mild
              discomfort are common at first. Avoid blowing your nose, heavy lifting and hard exercise until the doctor
              says it is safe.
            </p>
            <p className="text-slate-700 leading-relaxed">
              Contact the hospital quickly if you have heavy bleeding, fever or pain that keeps getting worse.
            </p>
          </div>
          <div className={styles.stack}>
            <h2 className="text-2xl font-bold text-slate-900">Possible risks</h2>
            <ul className={`${styles.list} text-slate-700`}>
              {risks.map((r) => <li key={r}>{r}</li>)}
            </ul>
            <p className="text-slate-700 leading-relaxed">The doctor will explain which risks apply to you.</p>
          </div>
        </section>

        {/* 5. Doctor */}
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

        <ChoosingDoctor topic="septoplasty" />

        <SurgeryFaqSection faqs={faqs} />

        {/* 6. Closing contact */}
        <section className={`${styles.hero} ${styles.stack}`} style={{ display: "flex", alignItems: "flex-start" }}>
          <h2 className="text-2xl font-bold text-slate-900">Want to know if you need septoplasty?</h2>
          <p className="text-slate-700 max-w-2xl">
            Call or send your reports on WhatsApp. You can also{" "}
            <a href="#callback" className="underline text-teal-800 font-medium">request a callback</a>{" "}
            or read about{" "}
            <Link href="/surgery/packless-septoplasty-cost-delhi" className="underline text-teal-800 font-medium">cost and insurance</Link>.
          </p>
          {contactButtons}
        </section>
      </main>
    <ConsultSection topic="septoplasty" />
    </>
  );
}
