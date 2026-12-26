import ConditionGuide, { conditionMetadata } from "@/components/seo/ConditionGuide";

const content = {
  path: "/conditions/ear-wax-removal",
  name: "Ear wax removal",
  condition: { name: "Impacted cerumen", alternateName: ["Ear wax blockage", "Blocked ear", "Impacted ear wax"] },
  title: "Ear Wax Removal in Delhi | Ear Cleaning by ENT Doctor",
  description:
    "Blocked ear or dull hearing? Ear wax removal and ear cleaning by an ENT doctor in Jasola, CR Park and Arjun Nagar, South Delhi. Know the safe methods and what to avoid.",
  h1: "Ear Wax Removal and Ear Cleaning in Delhi",
  hero: "ear-wax-blockage",
  lead: [
    "Ear wax is normal. It protects the skin of the ear canal and usually moves out by itself, so most people never need their ears cleaned.",
    "Wax needs treatment when it blocks the ear, causes symptoms, or stops the doctor from seeing the eardrum. An ENT doctor can look inside, confirm that wax is the real problem, and remove it safely.",
  ],
  sections: [
    {
      heading: "Signs of ear wax blockage",
      intro: "Symptoms often start after a bath or swimming, because water makes the wax swell.",
      list: [
        "A blocked or full feeling in the ear.",
        "Dull or reduced hearing.",
        "Ringing or buzzing in the ear.",
        "Earache or itching.",
        "Mild dizziness or a cough, in some people.",
        "A hearing aid that whistles or stops working well.",
      ],
      outro: "Infection, fluid behind the eardrum and hearing nerve problems can feel the same. This is why the ear should be examined before anything is put into it.",
    },
    {
      heading: "How does an ENT doctor remove ear wax?",
      intro: "The method depends on how hard the wax is, the shape of your ear canal and the condition of the eardrum.",
      cards: [
        ["Softening drops", "Hard wax may need drops for a few days first. Sometimes this is all that is needed.", "ear-wax-softening-drops"],
        ["Suction", "A fine suction tube draws out the wax while the doctor looks through a microscope or endoscope. No water is used. You will hear a loud hissing sound.", "ear-wax-suction"],
        ["Instruments", "Small hooks, loops or forceps lift out solid pieces of wax under direct vision.", "ear-wax-instrument-removal"],
        ["Ear irrigation", "Body-temperature water washes out soft wax. It is avoided if you have a hole in the eardrum, a grommet, past ear surgery or an active infection.", "ear-irrigation"],
      ],
      outro: "Removal is usually done in the OPD and often takes only a few minutes. You may feel pressure, noise or brief discomfort. Tell the doctor if it hurts. Very hard wax may need a second visit.",
    },
    {
      heading: "Ear cleaning at home: what is safe and what is not",
      figures: {
        cols: 2,
        items: [
          ["cotton-bud-pushes-ear-wax-deeper", "Not safe: cotton buds or pins", "They push wax deeper and can injure the canal or eardrum. Keys, hairpins and matchsticks are just as risky."],
          ["clean-only-the-outer-ear", "Safe: a damp cloth outside", "Wipe only the outer ear. The canal does not need daily cleaning, and nothing should go into it."],
        ],
      },
      cards: [
        ["Avoid ear candles", "They do not remove wax and can cause burns."],
        ["Avoid roadside ear cleaning", "Unclean tools and poor light can lead to infection or a torn eardrum."],
        ["Be careful with camera ear picks", "Home cameras with metal or plastic tips can still scratch the ear if your hand slips."],
        ["Drops can help some people", "A few drops of olive oil or a pharmacy wax softener may help. Do not use drops if you have ear pain, discharge, a grommet, past ear surgery or a possible hole in the eardrum."],
      ],
    },
    {
      heading: "Who should have wax removed only by a doctor?",
      list: [
        "People with a hole in the eardrum, a grommet or past ear surgery.",
        "People with diabetes or weak immunity, because ear infections can be more serious.",
        "People who take blood thinners.",
        "People who hear with only one ear.",
        "Young children, who may move suddenly.",
        "Hearing aid users, who may need regular ear checks.",
      ],
    },
  ],
  warning: {
    heading: "When a blocked ear is not just wax",
    intro: "See an ENT doctor promptly, and do not try to clean the ear, if you have:",
    list: [
      "Sudden hearing loss. This needs same-day care, even if you think it is wax.",
      "Severe ear pain, fever, or swelling behind the ear.",
      "Pus or blood coming from the ear.",
      "Strong spinning dizziness or weakness of the face.",
      "A button battery stuck in the ear. This is an emergency. Other objects or insects also need a doctor to remove them.",
    ],
  },
  local: {
    heading: "Ear cleaning near you: Jasola, CR Park and Arjun Nagar",
    intro:
      "Call before you come and say that you need an ear wax check, so the team can guide you to a suitable time.",
    jasola:
      "Open every day from the morning, for patients from Jasola, Sarita Vihar, Shaheen Bagh, Okhla and nearby areas.",
    crPark:
      "Evening ear checks after work or school for CR Park, Kalkaji, Govindpuri and Greater Kailash.",
    arjunNagar:
      "Afternoon OPD every day, close to Safdarjung Enclave, Green Park and Bhikaji Cama Place.",
  },
  india: {
    heading: "Visiting from another part of Delhi NCR or India?",
    text: [
      "Ear wax cannot be removed on a video call, so you need to visit a clinic. If you live far from Delhi, an ENT doctor in your own city can usually treat simple wax.",
      "A visit to us may be useful if you have a hole in the eardrum, past ear surgery, repeated infections or hearing loss that continues after wax removal. You can first discuss your reports by video consultation.",
    ],
  },
  faqs: [
    { q: "Does ear wax removal hurt?", a: "Most people feel only pressure, noise or mild discomfort. It can be sore if the wax is very hard or the canal is infected. Tell the doctor if you feel pain, so the method can be changed or drops used first." },
    { q: "How long does ear wax removal take?", a: "It often takes only a few minutes for each ear. Hard wax may need softening drops for a few days and a second visit." },
    { q: "How do I choose the best doctor for ear cleaning near me?", a: "Choose a qualified ENT doctor who examines the ear first, uses clean instruments under a good view, and checks the eardrum afterwards. Avoid roadside cleaners and anyone who cleans the ear without looking inside." },
    { q: "How often should I get my ears cleaned?", a: "Most people never need it. If you make a lot of wax or use hearing aids, your doctor may suggest a regular check, such as every 6 to 12 months." },
    { q: "Is suction safer than ear syringing?", a: "Suction lets the doctor see the ear during cleaning and uses no water, so it is often preferred if there is a hole in the eardrum or past ear surgery. Both methods have small risks, such as soreness, infection or injury." },
    { q: "Will my hearing return after wax removal?", a: "If wax was the only cause, hearing usually improves straight away. If it stays dull, you need a hearing test to look for another cause." },
    { q: "Can I fly or swim with blocked ears?", a: "Wax can swell after swimming and pressure changes may be uncomfortable when flying. It is better to have a blocked ear checked first." },
  ],
  related: [
    ["Tinnitus", "/conditions/tinnitus"],
    ["Hearing loss", "/conditions/hearingloss"],
    ["Ear infections", "/conditions/ear-infections"],
    ["Eardrum repair", "/specialities/tympanoplasty-surgery"],
    ["Children's ENT", "/conditions/paediatric-ent"],
  ],
};

export const metadata = conditionMetadata(content);

export default function EarWaxRemovalPage() {
  return <ConditionGuide content={content} />;
}
