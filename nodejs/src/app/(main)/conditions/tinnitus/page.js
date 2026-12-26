import ConditionGuide, { conditionMetadata } from "@/components/seo/ConditionGuide";

const content = {
  path: "/conditions/tinnitus",
  name: "Tinnitus",
  condition: { name: "Tinnitus", alternateName: ["Ringing in the ears", "Ear ringing", "Buzzing in the ear"] },
  title: "Tinnitus Treatment in Delhi | Ear Ringing | Dr. D.S. Kushwah",
  description:
    "Ringing or buzzing in the ear? Learn tinnitus causes, tests and treatment. ENT clinics in Jasola, CR Park and Arjun Nagar, South Delhi. Video consultation across India.",
  h1: "Tinnitus Treatment in Delhi: Help for Ringing in the Ears",
  hero: "ringing-in-the-ear",
  lead: [
    "Tinnitus is a sound you hear in one or both ears, or in the head, when nothing outside is making it. It may be a ringing, buzzing, hissing, humming or whistling sound.",
    "It is a symptom, not a disease. The first step is an ear examination and a hearing test to look for the cause. Some causes, such as ear wax, are simple to treat. When the sound stays, there are good ways to make it less troublesome.",
  ],
  sections: [
    {
      heading: "What does tinnitus sound like?",
      intro: "Describing the sound helps your doctor decide which tests you need.",
      cards: [
        ["Ringing or whistling", "A steady high-pitched sound, often linked with hearing loss from age or loud noise. It is usually most noticeable in a quiet room.", "tinnitus-ringing"],
        ["Buzzing, humming or hissing", "This may come and go. Wax, fluid behind the eardrum or an inner-ear problem can all cause it.", "tinnitus-buzzing"],
        ["Heartbeat in the ear", "A whooshing or thumping sound in time with your pulse is called pulsatile tinnitus. It always needs a medical check.", "tinnitus-heartbeat"],
        ["Clicking", "Quick clicks can come from small muscles in the middle ear or palate, or from the jaw joint.", "tinnitus-clicking"],
      ],
    },
    {
      heading: "What causes ringing in the ears?",
      figures: {
        cols: 1,
        items: [
          ["tinnitus-inside-the-ear", "What happens inside the ear", "Often the fine cells of the inner ear are damaged by age or loud noise. The brain then gets less sound from the ear and can create a sound of its own."],
        ],
      },
      intro: "Many people have more than one cause. In some, no single cause is found even after proper tests.",
      cards: [
        ["Hearing loss", "This is the most common link. Hearing can be reduced even if you have not noticed it."],
        ["Loud noise", "Concerts, headphones at high volume, factory machines and firecrackers can damage the inner ear."],
        ["Ear wax or infection", "A blocked canal, fluid or infection can bring on tinnitus, which often improves once the ear is treated."],
        ["Inner-ear disorders", "Ménière's disease causes tinnitus with spells of vertigo, fullness in the ear and changing hearing."],
        ["Medicines", "High-dose aspirin, some antibiotics and some chemotherapy drugs can affect the ear. Do not stop a prescribed medicine without asking your doctor."],
        ["Other health problems", "Jaw or neck problems, high blood pressure, anaemia and thyroid disease may play a part. Stress and poor sleep can make the sound feel louder."],
      ],
    },
    {
      heading: "How is tinnitus diagnosed?",
      intro: "Your doctor will ask when the sound started, whether it is in one ear or both, and how it affects sleep and work. Tests depend on what is found.",
      list: [
        "Ear examination to check for wax, infection or an eardrum problem.",
        "Pure tone audiometry, a hearing test that shows how well you hear each pitch.",
        "Tympanometry, which checks the eardrum and middle ear.",
        "Blood tests, if your history suggests anaemia, thyroid or another medical problem.",
        "MRI or another scan, usually when tinnitus is in one ear only, beats with the pulse, or comes with uneven hearing loss or nerve symptoms. Most people do not need a scan.",
      ],
    },
    {
      heading: "What treatment is available for tinnitus?",
      intro: "Treatment has two aims: to correct any cause that can be corrected, and to reduce how much the sound disturbs you.",
      cards: [
        ["Treating the cause", "This may mean removing wax, treating an infection, or managing middle-ear or inner-ear disease."],
        ["Hearing aids", "If you have hearing loss, hearing aids often make tinnitus less noticeable because you hear more of the sounds around you."],
        ["Sound therapy", "Soft background sound, such as a fan, rain sounds or a sound generator, makes the contrast with silence smaller. This helps many people at bedtime."],
        ["Counselling and CBT", "Cognitive behavioural therapy does not remove the sound. It has good evidence for reducing the distress and sleep problems it causes."],
        ["Sleep and stress care", "Regular sleep hours, less evening caffeine if it bothers you, and relaxation practice can all help."],
        ["Hearing protection", "Use earplugs around loud noise and keep headphone volume low to prevent further damage."],
      ],
      outro: "No tablet has been proven to cure tinnitus. Be careful with any product or clinic that promises a guaranteed cure.",
    },
  ],
  warning: {
    heading: "When is ringing in the ear urgent?",
    intro: "See a doctor the same day, or go to an emergency department, if tinnitus comes with any of these:",
    list: [
      "Sudden loss of hearing in one or both ears, over hours or up to three days. Early treatment gives a better chance of recovery.",
      "Weakness of the face, arm or leg, trouble speaking, or severe imbalance.",
      "A recent head injury.",
      "Severe vertigo with vomiting.",
      "Such severe distress that you have thoughts of harming yourself. In India you can call Tele-MANAS on 14416 at any time.",
    ],
  },
  local: {
    label: "Tinnitus care",
    heading: "Tinnitus doctor in South Delhi: Jasola, CR Park and Arjun Nagar",
    intro:
      "Choose the clinic and time that suit you. Bring any old hearing tests, scans and a list of your medicines.",
    jasola:
      "A daytime option for patients from Jasola, Sarita Vihar, Okhla and nearby Noida and Faridabad. Useful if you may need hearing tests as well as a consultation.",
    crPark:
      "An evening OPD for people in CR Park, Kalkaji, Greater Kailash and Nehru Place who cannot leave work during the day.",
    arjunNagar:
      "An afternoon OPD close to Safdarjung Enclave, Green Park and Hauz Khas.",
  },
  india: {
    heading: "Tinnitus consultation for patients across India",
    text: [
      "If you live outside Delhi, you can ask for a video consultation. A recent audiometry report from your own city makes the discussion much more useful.",
      "A video call cannot replace an ear examination. If your symptoms suggest that you need one, you will be advised to visit us or an ENT doctor near you.",
    ],
  },
  faqs: [
    { q: "Can tinnitus be cured?", a: "It depends on the cause. Tinnitus from ear wax or an infection often settles after treatment. Tinnitus linked with permanent hearing loss may not go away fully, but hearing aids, sound therapy and counselling can make it much less troublesome." },
    { q: "Which doctor should I see for ringing in the ears?", a: "Start with an ENT specialist. The ENT doctor can examine the ear, arrange a hearing test and decide whether you also need to see a neurologist or another specialist." },
    { q: "How do I choose the best tinnitus doctor in Delhi?", a: "There is no official ranking of doctors. Look for an MS or DNB in ENT, valid medical council registration, access to hearing tests, and a doctor who explains the likely cause and does not promise a guaranteed cure." },
    { q: "Why is my tinnitus worse at night?", a: "The room is quieter at night, so there is less sound to cover the ringing. Soft background sound and a regular sleep routine often help." },
    { q: "Is tinnitus a sign of a brain tumour?", a: "Very rarely. Most tinnitus has a common cause such as hearing loss. Tinnitus in only one ear, especially with reduced hearing on that side, should be checked because a small number of people have a benign growth on the hearing nerve." },
    { q: "Can ear wax cause ringing in the ear?", a: "Yes. Wax that blocks the ear canal can cause ringing, fullness and dull hearing. Do not use cotton buds, as they push wax deeper." },
    { q: "Can I consult for tinnitus online from outside Delhi?", a: "Yes, video consultation is available for patients in other cities and states. Call or WhatsApp +91-9311449825 to ask for a time, and keep your hearing test report ready." },
  ],
  related: [
    ["Ear wax removal", "/conditions/ear-wax-removal"],
    ["Hearing loss", "/conditions/hearingloss"],
    ["Vertigo", "/conditions/vertigo"],
    ["Ear infections", "/conditions/ear-infections"],
    ["Neuro-otology", "/specialities/neuro-otology"],
  ],
};

export const metadata = conditionMetadata(content);

export default function TinnitusPage() {
  return <ConditionGuide content={content} />;
}
