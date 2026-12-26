import { SHARE_IMAGES } from "@/lib/seo-image";
import SurgeryCostPage from "@/components/ui/SurgeryCostPage";

export const metadata = {
  title: "FESS Sinus Surgery Cost in Delhi | Dr. D.S. Kushwah",
  description: "What decides the cost of FESS (endoscopic sinus surgery) in Delhi, how it is done, recovery, risks and insurance. Ask for an estimate: +91-9311449825.",
  alternates: { canonical: "https://www.drdhirendrasinghkushwah.com/surgery/sinus-fess-cost-delhi" },
  openGraph: { images: SHARE_IMAGES, title: "FESS Sinus Surgery Cost in Delhi | Dr. D.S. Kushwah", description: "What decides the cost of FESS (endoscopic sinus surgery) in Delhi, how it is done, recovery, risks and insurance. Ask for an estimate: +91-9311449825.", url: "https://www.drdhirendrasinghkushwah.com/surgery/sinus-fess-cost-delhi", type: "website" },
};

const content = {
  path: "/surgery/sinus-fess-cost-delhi",
  name: "FESS (Endoscopic Sinus Surgery)",
  heading: "FESS Sinus Surgery Cost in Delhi",
  intro: "FESS opens blocked sinuses through the nostrils, without a cut on the face. The cost depends on how many sinuses are treated and whether there are polyps.",
  cards: [
    { type: "problem", label: "Problem treated", value: "Long-lasting sinusitis or nasal polyps" },
    { type: "method", label: "Method", value: "Endoscope through the nostrils, no cut on the face" },
    { type: "detail", label: "Test needed", value: "Nasal endoscopy and a CT scan of the sinuses" },
    { type: "stay", label: "Hospital stay", value: "Same day or up to 24 hours" },
    { type: "recovery", label: "Recovery", value: "About 1 to 2 weeks" },
    { type: "insurance", label: "Insurance", value: "Cashless claim support, as per your policy" },
  ],
  costIntro: "There is no single price, because the surgery is planned from your CT scan. These three things matter most.",
  costFactors: [
    { title: "How many sinuses are blocked", text: "Treating one or two sinuses on one side is a smaller surgery than treating both sides." },
    { title: "Polyps or a bent septum", text: "Removing polyps, or correcting a deviated septum in the same sitting, adds to the surgery." },
    { title: "Hospital stay and insurance", text: "The room you choose, the length of stay and what your policy pays for all change the amount you pay yourself." },
  ],
  video: { file: "fess-animation", description: "a thin instrument removes polyps from a blocked sinus opening and air can enter the sinus" },
  steps: [
    "A thin endoscope is passed through the nostril.",
    "Polyps and swollen tissue that block the sinus are removed.",
    "The natural sinus opening is made wider.",
    "Mucus can drain and air can enter the sinus again.",
  ],
  recovery: [
    "Many people return to office work in a few days, and healing takes about 1 to 2 weeks. A blocked nose and light bleeding are common at first. Use the saline rinse as the doctor advises.",
    "Contact the hospital quickly if you have heavy bleeding, a change in vision, swelling around the eye, severe headache or clear watery fluid from the nose.",
  ],
  risks: [
    "Bleeding or infection",
    "Scar tissue that blocks the opening again",
    "Polyps or sinusitis coming back",
    "Change in the sense of smell",
    "Rarely, injury to the eye area",
    "Rarely, a leak of the fluid around the brain",
  ],
  faqs: [
    { q: "Does everyone with sinusitis need FESS?", a: "No. Most sinusitis is treated with medicines and nasal rinses. Surgery is considered when the problem continues in spite of proper treatment, or when polyps block the sinuses." },
    { q: "Can sinusitis come back after surgery?", a: "Yes, it can, especially with allergy or polyps. Nasal rinses, medicines and follow-up visits lower the chance." },
    { q: "Does health insurance cover FESS?", a: "Many policies cover it when the doctor advises it as a medical need. The hospital desk helps with cashless claims and reimbursement. Approval depends on your policy, its waiting period and your insurer." },
    { q: "How can I get a cost estimate?", a: "Send your sinus CT scan on WhatsApp to +91-9311449825, or ask for a callback using the form on this page. The final cost is confirmed after the doctor has examined you." },
  ],
  details: { href: "/specialities/nose-sinus-rhinology", label: "Read more about nose and sinus surgery" },
};

export default function SinusFESSCostPage() {
  return <SurgeryCostPage {...content} />;
}
