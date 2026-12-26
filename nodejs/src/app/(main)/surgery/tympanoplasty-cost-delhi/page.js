import { SHARE_IMAGES } from "@/lib/seo-image";
import SurgeryCostPage from "@/components/ui/SurgeryCostPage";

export const metadata = {
  title: "Tympanoplasty Cost in Delhi | Dr. D.S. Kushwah",
  description: "What decides the cost of tympanoplasty (eardrum repair) in Delhi, how it is done, recovery, risks and insurance. Ask for an estimate: +91-9311449825.",
  alternates: { canonical: "https://www.drdhirendrasinghkushwah.com/surgery/tympanoplasty-cost-delhi" },
  openGraph: { images: SHARE_IMAGES, title: "Tympanoplasty Cost in Delhi | Dr. D.S. Kushwah", description: "What decides the cost of tympanoplasty (eardrum repair) in Delhi, how it is done, recovery, risks and insurance. Ask for an estimate: +91-9311449825.", url: "https://www.drdhirendrasinghkushwah.com/surgery/tympanoplasty-cost-delhi", type: "website" },
};

const content = {
  path: "/surgery/tympanoplasty-cost-delhi",
  name: "Tympanoplasty (Eardrum Repair)",
  heading: "Tympanoplasty Cost in Delhi",
  intro: "Tympanoplasty closes a hole in the eardrum (kaan ka parda). The cost depends on the size of the hole and the condition of the small hearing bones.",
  cards: [
    { type: "problem", label: "Problem treated", value: "Hole in the eardrum, with ear discharge or hearing loss" },
    { type: "method", label: "Method", value: "Microscope or endoscope, often through the ear canal" },
    { type: "detail", label: "Test needed", value: "Ear examination and a hearing test (audiometry)" },
    { type: "stay", label: "Hospital stay", value: "Usually same-day discharge" },
    { type: "recovery", label: "Recovery", value: "About 2 to 4 weeks" },
    { type: "insurance", label: "Insurance", value: "Cashless claim support, as per your policy" },
  ],
  costIntro: "There is no single price, because not every eardrum needs the same repair. These three things matter most.",
  costFactors: [
    { title: "Size and place of the hole", text: "A small hole in the centre is simpler to close than a large one or one at the edge." },
    { title: "The hearing bones", text: "If infection has damaged the tiny bones behind the eardrum, they may need repair in the same surgery (ossiculoplasty)." },
    { title: "Hospital stay and insurance", text: "The room you choose, the length of stay and what your policy pays for all change the amount you pay yourself." },
  ],
  video: { file: "tympanoplasty-animation", description: "a tissue patch closes a hole in the eardrum and the eardrum vibrates with sound again" },
  steps: [
    "The surgeon reaches the eardrum, through the ear canal where possible.",
    "The edges of the hole are cleaned.",
    "A thin patch of your own tissue is placed over the hole.",
    "The eardrum heals over the patch in the following weeks.",
  ],
  recovery: [
    "Many people return to desk work in 3 to 5 days. Keep water out of the ear, do not blow your nose hard, and ask the doctor before flying for the first few weeks.",
    "Contact the hospital quickly if you have fever, heavy discharge, strong dizziness or weakness on one side of the face.",
  ],
  risks: [
    "Infection or bleeding",
    "The patch does not heal and the hole stays or returns",
    "Hearing does not improve, or rarely gets worse",
    "Dizziness or ringing in the ear",
    "Change in taste for some time",
    "Rarely, weakness of the facial nerve",
  ],
  faqs: [
    { q: "Does every hole in the eardrum need surgery?", a: "No. Some small holes heal on their own. Surgery is considered when the hole does not close, the ear keeps discharging or hearing is affected." },
    { q: "Will my hearing improve?", a: "It often improves, but this depends on the hearing bones and the inner ear. The hearing test before surgery helps the doctor tell you what to expect." },
    { q: "Does health insurance cover tympanoplasty?", a: "Many policies cover it when the doctor advises it as a medical need. The hospital desk helps with cashless claims and reimbursement. Approval depends on your policy, its waiting period and your insurer." },
    { q: "How can I get a cost estimate?", a: "Send your hearing test and any ear reports on WhatsApp to +91-9311449825, or ask for a callback using the form on this page. The final cost is confirmed after the doctor has examined you." },
  ],
  details: { href: "/specialities/tympanoplasty-surgery", label: "Read more about tympanoplasty" },
};

export default function TympanoplastyCostPage() {
  return <SurgeryCostPage {...content} />;
}
