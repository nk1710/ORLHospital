import { SHARE_IMAGES } from "@/lib/seo-image";
import SurgeryCostPage from "@/components/ui/SurgeryCostPage";

export const metadata = {
  title: "Coblation Tonsillectomy Cost in Delhi | Dr. D.S. Kushwah",
  description: "What decides the cost of coblation tonsillectomy in Delhi for children and adults, plus recovery, risks and insurance. For an estimate: +91-9311449825.",
  alternates: { canonical: "https://www.drdhirendrasinghkushwah.com/surgery/coblation-tonsillectomy-cost-delhi" },
  openGraph: { images: SHARE_IMAGES, title: "Coblation Tonsillectomy Cost in Delhi | Dr. D.S. Kushwah", description: "What decides the cost of coblation tonsillectomy in Delhi for children and adults, plus recovery, risks and insurance. For an estimate: +91-9311449825.", url: "https://www.drdhirendrasinghkushwah.com/surgery/coblation-tonsillectomy-cost-delhi", type: "website" },
};

const content = {
  path: "/surgery/coblation-tonsillectomy-cost-delhi",
  name: "Coblation Tonsillectomy",
  heading: "Coblation Tonsillectomy Cost in Delhi",
  intro: "Tonsillectomy removes tonsils that keep getting infected or block breathing. The cost depends on the method used and whether the adenoids are removed too.",
  cards: [
    { type: "problem", label: "Problem treated", value: "Repeated tonsillitis, or snoring with blocked breathing" },
    { type: "method", label: "Method", value: "Coblation, which removes tissue at low temperature" },
    { type: "detail", label: "Who it is for", value: "Children and adults, after an ENT examination" },
    { type: "stay", label: "Hospital stay", value: "Usually same-day discharge" },
    { type: "recovery", label: "Recovery", value: "About 1 to 2 weeks" },
    { type: "insurance", label: "Insurance", value: "Cashless claim support, as per your policy" },
  ],
  costIntro: "There is no single price, because the plan differs for each child or adult. These three things matter most.",
  costFactors: [
    { title: "Tonsils only, or adenoids too", text: "Many children need both removed in the same sitting, which adds to the surgery." },
    { title: "The method", text: "Coblation uses a special single-use wand, and this is part of the cost." },
    { title: "Hospital stay and insurance", text: "The room you choose, the length of stay and what your policy pays for all change the amount you pay yourself." },
  ],
  video: { file: "tonsillectomy-animation", description: "a coblation wand removes enlarged tonsils from both sides of the throat" },
  steps: [
    "The surgery is done through the open mouth, under general anaesthesia.",
    "A thin coblation wand removes the tonsil tissue on each side.",
    "The wand also helps to seal small blood vessels.",
    "The throat heals over the next days.",
  ],
  recovery: [
    "Sore throat is normal and can last 1 to 2 weeks. Give plenty of fluids and soft food, and the pain medicine the doctor prescribes. Children usually stay home from school until they are eating and sleeping well.",
    "Any fresh bleeding from the mouth or nose needs emergency care at once, even many days after surgery. Also call if there is high fever or the patient cannot drink.",
  ],
  risks: [
    "Bleeding, on the day or up to two weeks later",
    "Throat and ear pain",
    "Infection",
    "Not drinking enough because of pain",
    "Change in voice for some time",
    "Risks of general anaesthesia",
  ],
  faqs: [
    { q: "Does every child with tonsillitis need surgery?", a: "No. Most throat infections are treated with medicines. Surgery is considered when infections keep coming back or large tonsils disturb breathing and sleep." },
    { q: "Does removing tonsils weaken immunity?", a: "The body has many other tissues that fight infection, and studies have not shown an important loss of protection for most people. Ask the doctor if your child has an immune problem." },
    { q: "Does health insurance cover tonsillectomy?", a: "Many policies cover it when the doctor advises it as a medical need. The hospital desk helps with cashless claims and reimbursement. Approval depends on your policy, its waiting period and your insurer." },
    { q: "How can I get a cost estimate?", a: "Send the doctor's prescription and any reports on WhatsApp to +91-9311449825, or ask for a callback using the form on this page. The final cost is confirmed after the doctor has examined you." },
  ],
  details: { href: "/specialities/tonsillectomy-surgery", label: "Read more about tonsillectomy" },
};

export default function CoblationTonsillectomyCostPage() {
  return <SurgeryCostPage {...content} />;
}
