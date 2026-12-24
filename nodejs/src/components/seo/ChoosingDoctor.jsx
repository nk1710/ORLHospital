import Link from "next/link";

// Answers the "best ENT doctor in ..." searches as a patient question. It must
// never call the doctor "best" or "top": NMC advertising rules forbid that claim.
const CREDENTIALS =
  "Dr. Dhirendra Singh Kushwah holds an MBBS and MS (ENT), has more than 25 years of experience and is registered with the Delhi Medical Council.";

const CONTENT = {
  delhi: {
    heading: "How do I choose the best ENT doctor in Delhi?",
    intro:
      "Many people search for the best ENT doctor, best ENT specialist or best ENT surgeon in Delhi, Delhi NCR or South Delhi. There is no official ranking of doctors, so the right choice depends on your problem. These checks help.",
    points: [
      ["Qualification", "Look for an MS or DNB in ENT and a valid medical council registration."],
      ["Experience with your problem", "Ear, sinus, voice and cochlear implant care need different skills. Ask how often the doctor treats your condition."],
      ["Clear explanation", "The doctor should explain the tests, the options without surgery, and the risks."],
      ["Easy follow-up", "Pick a clinic you can reach again. In South Delhi, Dr. Kushwah consults at Jasola, CR Park and Arjun Nagar."],
    ],
    link: ["/about/drdhirendrasinghkushwah", "See Dr. Kushwah's full qualifications"],
  },
  jasola: {
    heading: "How do I choose the best ENT doctor in Jasola?",
    intro:
      "If you are looking for the best ENT specialist, ENT surgeon or ENT hospital in Jasola, Sarita Vihar, Okhla or Shaheen Bagh, compare these points before you book.",
    points: [
      ["Consultation and surgery in one place", "ORL International Hospital, Jasola Vihar has both ENT OPD and operation theatres, so you need not change hospitals if surgery is advised."],
      ["OPD timing", "ENT OPD in Jasola runs Monday to Sunday, 9:30 AM to 3:30 PM."],
      ["Insurance", "If surgery is planned, ask the hospital desk about cashless claims before admission."],
    ],
    link: ["/facilities", "See the hospital facilities"],
  },
  crPark: {
    heading: "How do I choose the best ENT doctor in CR Park?",
    intro:
      "People in CR Park, Kalkaji, Greater Kailash and Nehru Place often search for the best ENT specialist or ENT surgeon nearby. These points matter more than any list.",
    points: [
      ["Evening OPD", "The CR Park clinic is open Monday to Saturday, 6:30 PM to 9:00 PM, which suits office-goers and school children."],
      ["Same doctor if you need surgery", "Dr. Kushwah sees patients in CR Park and operates at the Jasola hospital, so your surgeon already knows your case."],
      ["Bring old reports", "Earlier audiometry, CT scans and prescriptions help avoid repeat tests."],
    ],
    link: ["/location/jasola", "See the Jasola hospital"],
  },
  arjunNagar: {
    heading: "How do I choose the best ENT doctor in Safdarjung Enclave?",
    intro:
      "Looking for the best ENT specialist or ENT surgeon near Safdarjung Enclave, Arjun Nagar, Green Park or Hauz Khas? Check these before you decide.",
    points: [
      ["Afternoon OPD", "The Arjun Nagar clinic is open Monday to Sunday, 4:00 PM to 6:00 PM."],
      ["Private clinic, not Safdarjung Hospital", "This is a separate clinic and is not part of the government Safdarjung Hospital."],
      ["Range of care", "Ear, nose, throat, vertigo and children's ENT problems can all be assessed here."],
    ],
    link: ["/specialities", "See all ENT services"],
  },
  palwal: {
    heading: "How do I choose the best ENT doctor in Palwal?",
    intro:
      "If you are searching for the best ENT specialist or ENT surgeon in Palwal, check who will see you, on which day, and where surgery would be done.",
    points: [
      ["Know the visiting day", "Dr. Kushwah is available in Palwal every Tuesday by prior appointment. The ENT team is available 24×7."],
      ["Less travel to Delhi", "Consultation and follow-up can be done in Palwal. Ask at your visit where any advised surgery would take place."],
      ["Call first", "Confirm the appointment on +91-9311449825 before travelling."],
    ],
    link: ["/location", "See all centres"],
  },
  septoplasty: {
    heading: "How do I choose the best septoplasty surgeon in Delhi?",
    intro:
      "Patients from Delhi and other parts of India ask how to find the best septoplasty (DNS) surgeon. These questions are worth asking any surgeon.",
    points: [
      ["Do I really need surgery?", "A nasal endoscopy should confirm that the bent septum is causing your symptoms."],
      ["Will packing be used?", "Ask whether the surgeon uses dissolvable stitches, packs or splints, and why."],
      ["Will anything else be treated?", "Sinus disease or enlarged turbinates may need attention in the same operation."],
    ],
  },
  cochlear: {
    heading: "How do I choose the best cochlear implant surgeon in India?",
    intro:
      "Families looking for the best cochlear implant surgeon in Delhi or elsewhere in India should look at the whole programme, not only the operation.",
    points: [
      ["Full assessment first", "Hearing tests and scans should confirm that an implant is suitable."],
      ["Therapy after surgery", "Switch-on, mapping and speech therapy continue for months. Ask who will provide them and where."],
      ["Device and support", "Ask about the implant options, warranty, and service near your home."],
    ],
  },
  tympanoplasty: {
    heading: "How do I choose the best tympanoplasty surgeon in Delhi?",
    intro:
      "If you are comparing the best eardrum repair surgeons in Delhi or India, these questions will help you decide.",
    points: [
      ["Hearing test before surgery", "Audiometry shows how much hearing is lost and whether the ear bones may be involved."],
      ["Which technique and why?", "Ask whether a microscope or an endoscope will be used, and whether a cut behind the ear is needed."],
      ["Aftercare", "Ask how long to keep the ear dry and when the follow-up hearing test is done."],
    ],
  },
  sinus: {
    heading: "How do I choose the best sinus doctor in Delhi?",
    intro:
      "When searching for the best sinus specialist in Delhi or South Delhi, look for a doctor who finds the cause before suggesting surgery.",
    points: [
      ["Endoscopy and CT where needed", "These show whether the problem is allergy, infection, polyps or a bent septum."],
      ["Medicines first in most cases", "Surgery such as FESS is usually considered when proper medical treatment has not helped enough."],
      ["Long-term plan", "Allergy and polyps can return, so ask about follow-up after treatment."],
    ],
    link: ["/conditions/sinusitis", "Read about sinusitis"],
  },
};

export default function ChoosingDoctor({ topic }) {
  const { heading, intro, points, link } = CONTENT[topic];

  return (
    <section
      id="choosing-a-doctor"
      style={{ maxWidth: "1024px", margin: "0 auto", padding: "48px 20px" }}
    >
      <h2 style={{ fontSize: "26px", lineHeight: 1.3, fontWeight: 700, color: "#0f172a", margin: 0 }}>
        {heading}
      </h2>
      <p style={{ marginTop: "12px", color: "#475569", lineHeight: 1.75 }}>{intro}</p>
      <ul
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
          gap: "14px",
          margin: "20px 0 0",
          padding: 0,
          listStyle: "none",
        }}
      >
        {points.map(([title, text]) => (
          <li
            key={title}
            style={{ padding: "16px 18px", border: "1px solid #ccfbf1", borderRadius: "14px", background: "#f0fdfa" }}
          >
            <h3 style={{ fontSize: "16px", fontWeight: 700, color: "#115e59", margin: 0 }}>{title}</h3>
            <p style={{ margin: "6px 0 0", fontSize: "15px", color: "#475569", lineHeight: 1.65 }}>{text}</p>
          </li>
        ))}
      </ul>
      <p style={{ marginTop: "18px", color: "#334155", lineHeight: 1.75 }}>
        {CREDENTIALS}{" "}
        {link && (
          <Link href={link[0]} style={{ color: "#0f766e", fontWeight: 600, textDecoration: "underline" }}>
            {link[1]}
          </Link>
        )}
      </p>
    </section>
  );
}
