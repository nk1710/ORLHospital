import { SHARE_IMAGES } from "@/lib/seo-image";
import SurgeryCostPage from "@/components/ui/SurgeryCostPage";

export const metadata = {
  title: "Cochlear Implant Cost in India | Dr. D.S. Kushwah",
  description: "What decides the cost of a cochlear implant in India: device, surgery, speech therapy and insurance. Ask for an estimate in Delhi: +91-9311449825.",
  alternates: { canonical: "https://www.drdhirendrasinghkushwah.com/surgery/cochlear-implant-cost-india" },
  openGraph: { images: SHARE_IMAGES, title: "Cochlear Implant Cost in India | Dr. D.S. Kushwah", description: "What decides the cost of a cochlear implant in India: device, surgery, speech therapy and insurance. Ask for an estimate in Delhi: +91-9311449825.", url: "https://www.drdhirendrasinghkushwah.com/surgery/cochlear-implant-cost-india", type: "website" },
};

const content = {
  path: "/surgery/cochlear-implant-cost-india",
  name: "Cochlear Implant Surgery",
  heading: "Cochlear Implant Cost in India",
  intro: "A cochlear implant helps people with severe hearing loss when hearing aids are not enough. The device is the biggest part of the cost, followed by surgery and speech therapy.",
  cards: [
    { type: "problem", label: "Problem treated", value: "Severe to profound hearing loss in children and adults" },
    { type: "method", label: "Method", value: "A thin electrode is placed inside the cochlea" },
    { type: "detail", label: "Tests needed", value: "Hearing tests, hearing aid trial, CT and MRI scans" },
    { type: "stay", label: "Hospital stay", value: "About 24 to 48 hours" },
    { type: "recovery", label: "Device switched on", value: "About 4 weeks after surgery" },
    { type: "insurance", label: "Insurance", value: "Cashless claim support, as per your policy" },
  ],
  costIntro: "The total depends on more than the surgery. These three things matter most.",
  costFactors: [
    { title: "The implant you choose", text: "Brands and models differ in price, warranty and features. An implant in both ears costs more than in one." },
    { title: "Speech therapy and device care", text: "Regular therapy and device programming continue after surgery, and batteries and parts need replacing over the years." },
    { title: "Hospital stay and insurance", text: "The room you choose, the length of stay and what your policy pays for all change the amount you pay yourself." },
  ],
  video: { file: "cochlear-implant-animation", description: "a thin electrode slides into the spiral cochlea and sends signals to the hearing nerve" },
  steps: [
    "A small cut is made behind the ear.",
    "The internal receiver is placed under the skin.",
    "A thin electrode is slid into the cochlea, as the animation shows.",
    "About 4 weeks later the outer processor is fitted and switched on.",
  ],
  recovery: [
    "Most people rest for one to two weeks. Sound is new to the brain after switch-on, so listening improves slowly with practice and speech therapy over months.",
    "Contact the hospital quickly if you have fever, swelling behind the ear, strong headache, a stiff neck or weakness on one side of the face.",
  ],
  risks: [
    "Infection, including a small risk of meningitis",
    "Dizziness or ringing in the ear",
    "Loss of any natural hearing left in that ear",
    "Change in taste for some time",
    "Device failure that needs another surgery",
    "Rarely, weakness of the facial nerve",
  ],
  faqs: [
    { q: "At what age should a child get a cochlear implant?", a: "Earlier is usually better for learning speech, often around one year of age when a child is born deaf. The team decides after hearing tests, scans and a hearing aid trial." },
    { q: "Is any government help available?", a: "Some central and state schemes support cochlear implants for eligible children. Ask the hospital desk which scheme may apply to you." },
    { q: "Do you help patients from other countries?", a: "Yes. The team can help with the visa invitation letter, travel and local stay." },
    { q: "Does health insurance cover a cochlear implant?", a: "Many policies cover it when the doctor advises it as a medical need. The hospital desk helps with cashless claims and reimbursement. Approval depends on your policy, its waiting period and your insurer." },
    { q: "How can I get a cost estimate?", a: "Send the hearing tests and scan reports on WhatsApp to +91-9311449825, or ask for a callback using the form on this page. The final cost is confirmed after the doctor has examined you." },
  ],
  details: { href: "/specialities/cochlear-hearing-implants", label: "Read more about cochlear implants" },
};

export default function CochlearImplantCostPage() {
  return <SurgeryCostPage {...content} />;
}
