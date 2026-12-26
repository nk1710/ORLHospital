import Link from "next/link";

// Links from the clinic location pages to the condition and procedure pages,
// so patients (and Google) can reach the detailed page for their problem.
const TOPICS = [
  { label: "Sinusitis", href: "/conditions/sinusitis" },
  { label: "Nasal Blockage", href: "/conditions/nasal-blockage" },
  { label: "Ear Infections", href: "/conditions/ear-infections" },
  { label: "Hearing Loss", href: "/conditions/hearingloss" },
  { label: "Vertigo", href: "/conditions/vertigo" },
  { label: "Tinnitus", href: "/conditions/tinnitus" },
  { label: "Ear Wax Removal", href: "/conditions/ear-wax-removal" },
  { label: "Snoring & Sleep Apnea", href: "/conditions/snoring-sleep-apnea" },
  { label: "Adenoids", href: "/conditions/adenoids" },
  { label: "Nasal Polyps", href: "/conditions/nasal-polyps" },
  { label: "Nosebleed", href: "/conditions/nosebleed" },
  { label: "Thyroid & Neck Lump", href: "/conditions/thyroid-neck-lump" },
  { label: "Loss of Smell", href: "/conditions/loss-of-smell" },
  { label: "Facial Paralysis", href: "/conditions/facial-paralysis" },
  { label: "Tonsillitis", href: "/conditions/tonsillitis" },
  { label: "Voice Disorders", href: "/conditions/voice-disorders" },
  { label: "Allergies", href: "/conditions/allergies" },
  { label: "Paediatric ENT", href: "/conditions/paediatric-ent" },
  { label: "Endoscopic Sinus Surgery", href: "/specialities/nose-sinus-rhinology" },
  { label: "Septoplasty", href: "/specialities/septoplasty" },
  { label: "Tympanoplasty", href: "/specialities/tympanoplasty-surgery" },
  { label: "Cochlear Implant", href: "/specialities/cochlear-hearing-implants" },
  { label: "Pediatric ENT Surgery", href: "/specialities/pediatric-ent" },
  { label: "Neuro-Otology", href: "/specialities/neuro-otology" },
  { label: "Laryngology", href: "/specialities/laryngology" },
  { label: "Head & Neck Surgery", href: "/specialities/head-neck-surgery" },
];

export default function EntTopicLinks() {
  return (
    <ul className="mt-8 flex flex-wrap justify-center gap-3">
      {TOPICS.map((topic) => (
        <li key={topic.href}>
          <Link
            href={topic.href}
            className="inline-block rounded-full border border-slate-200 bg-slate-50 px-4 py-2 text-sm text-slate-700 transition hover:border-teal-300 hover:bg-teal-50 hover:text-teal-800"
          >
            {topic.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
