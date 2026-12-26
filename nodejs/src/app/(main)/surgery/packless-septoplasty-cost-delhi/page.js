import { SHARE_IMAGES } from "@/lib/seo-image";
import SurgeryCostPage from "@/components/ui/SurgeryCostPage";

export const metadata = {
  title: "Packless Septoplasty Cost in Delhi | Dr. D.S. Kushwah",
  description: "What decides the cost of packless septoplasty (DNS surgery) in Delhi, how it is done, recovery, risks and insurance. For an estimate: +91-9311449825.",
  alternates: { canonical: "https://www.drdhirendrasinghkushwah.com/surgery/packless-septoplasty-cost-delhi" },
  openGraph: { images: SHARE_IMAGES, title: "Packless Septoplasty Cost in Delhi | Dr. D.S. Kushwah", description: "What decides the cost of packless septoplasty (DNS surgery) in Delhi, how it is done, recovery, risks and insurance. For an estimate: +91-9311449825.", url: "https://www.drdhirendrasinghkushwah.com/surgery/packless-septoplasty-cost-delhi", type: "website" },
};

const content = {
  path: "/surgery/packless-septoplasty-cost-delhi",
  name: "Packless Septoplasty (DNS Surgery)",
  heading: "Packless Septoplasty Cost in Delhi",
  intro: "Septoplasty straightens the bent wall inside the nose. The cost depends on how bent it is and whether another nose problem is treated in the same surgery.",
  cards: [
    { type: "problem", label: "Problem treated", value: "Deviated nasal septum (DNS) with a blocked nose" },
    { type: "method", label: "Method", value: "Endoscopic, through the nostrils, no cut on the face" },
    { type: "detail", label: "Nasal packing", value: "Packless technique, held with dissolvable stitches" },
    { type: "stay", label: "Hospital stay", value: "Usually same-day discharge" },
    { type: "recovery", label: "Recovery", value: "About 1 to 2 weeks" },
    { type: "insurance", label: "Insurance", value: "Cashless claim support, as per your policy" },
  ],
  costIntro: "There is no single price, because each nose is different. These three things matter most.",
  costFactors: [
    { title: "How bent the septum is", text: "A mild bend is simpler to correct than a severe one, or one that has been operated on before." },
    { title: "Other problems in the nose", text: "Sinus surgery (FESS) or reducing swollen turbinates in the same sitting adds to the surgery." },
    { title: "Hospital stay and insurance", text: "The room you choose, the length of stay and what your policy pays for all change the amount you pay yourself." },
  ],
  video: { file: "septoplasty-animation", description: "a bent septum is straightened and air flows through both sides of the nose" },
  steps: [
    "The surgeon works through the nostrils.",
    "The bent cartilage and bone are reshaped.",
    "The septum is moved back to the centre.",
    "Dissolvable stitches hold it in place while it heals.",
  ],
  recovery: [
    "Most patients go home the same day and come back for a check at about one week. A stuffy nose and mild discomfort are common at first. Avoid blowing your nose and heavy exercise until the doctor says it is safe.",
    "Contact the hospital quickly if you have heavy bleeding, fever or pain that keeps getting worse.",
  ],
  risks: [
    "Bleeding or infection",
    "Blood collecting under the lining (septal haematoma)",
    "A small hole in the septum (perforation)",
    "Temporary numbness of the upper front teeth",
    "Blockage that continues or comes back",
  ],
  faqs: [
    { q: "Does packless surgery cost more than surgery with packing?", a: "The method is only one part of the cost. Ask for an estimate that lists the surgery, the stay and the medicines, so that you can compare properly." },
    { q: "Is septoplasty the same as a nose job?", a: "No. Septoplasty improves breathing and does not change the outer shape. Rhinoplasty changes the shape, and insurance usually treats it differently." },
    { q: "Does health insurance cover septoplasty?", a: "Many policies cover it when the doctor advises it as a medical need. The hospital desk helps with cashless claims and reimbursement. Approval depends on your policy, its waiting period and your insurer." },
    { q: "How can I get a cost estimate?", a: "Send your CT scan or doctor's prescription on WhatsApp to +91-9311449825, or ask for a callback using the form on this page. The final cost is confirmed after the doctor has examined you." },
  ],
  details: { href: "/specialities/septoplasty", label: "Read more about septoplasty" },
};

export default function PacklessSeptoplastyCostPage() {
  return <SurgeryCostPage {...content} />;
}
