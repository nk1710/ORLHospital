import ConditionGuide, { conditionMetadata } from "@/components/seo/ConditionGuide";

const content = {
  path: "/conditions/nosebleed",
  name: "Nosebleed",
  condition: {
    name: "Epistaxis",
    alternateName: [
      "Nosebleed",
      "Nose bleeding"
    ]
  },
  title: "Nosebleed Treatment in Delhi | Nose Bleeding ENT Doctor",
  description: "How to stop a nosebleed, common causes, and when nose bleeding is an emergency. ENT clinics in Jasola, CR Park and Arjun Nagar, South Delhi.",
  h1: "Nosebleed (Epistaxis): First Aid and Treatment in Delhi",
  hero: "nosebleed-first-aid",
  lead: [
    "Most nosebleeds come from small vessels at the front of the nose and stop with simple first aid.",
    "See an ENT doctor if bleeding keeps coming back. Heavy bleeding, or bleeding that does not stop with firm pressure, needs emergency care."
  ],
  sections: [
    {
      heading: "How to stop a nosebleed",
      intro: "This first aid is also called Trotter's method. It works for most nosebleeds.",
      figures: {
        cols: 4,
        items: [
          ["nosebleed-step-1-lean-forward", "1. Sit up and lean forward", "Blood comes out of the nose and does not go into the throat. Do not lie down."],
          ["nosebleed-step-2-pinch-soft-part", "2. Pinch the soft part", "Press firmly with finger and thumb, just below the bone."],
          ["nosebleed-step-3-breathe-through-mouth", "3. Breathe through the mouth", "Keep pressing for 10 to 15 minutes. Do not let go to check."],
          ["nosebleed-do-not-tilt-head-back", "Do not tilt the head back", "Blood can run into the throat and cause choking or vomiting."],
        ],
      },
      list: [
        "Spit out any blood instead of swallowing it.",
        "A cold pack on the nose may help, but pressure matters most.",
        "After it stops, do not blow or pick the nose, lift heavy weights or take very hot drinks for the rest of the day."
      ]
    },
    {
      heading: "Why does the nose bleed?",
      figures: {
        cols: 1,
        items: [
          ["where-nosebleeds-start", "Where the blood comes from", "Most nosebleeds start at the front of the nose, in a spot called Little's area where several small vessels meet. Bleeding from the back of the nose is less common, but it is heavier and needs hospital care."],
        ],
      },
      cards: [
        [
          "Dry air",
          "Delhi winters, heaters and air conditioning dry the lining of the nose."
        ],
        [
          "Picking or rubbing",
          "This is the most common reason in children."
        ],
        [
          "Allergy and infection",
          "Sneezing, blowing and swelling make small vessels break easily."
        ],
        [
          "Medicines",
          "Blood thinners, aspirin and nasal sprays used the wrong way can cause bleeding. Do not stop a blood thinner without medical advice."
        ],
        [
          "High blood pressure",
          "It can make bleeding harder to stop."
        ],
        [
          "Less common causes",
          "These include a bent septum, injury, bleeding disorders, dengue with low platelets, and growths in the nose."
        ]
      ]
    },
    {
      heading: "What can an ENT doctor do for repeated nosebleeds?",
      figures: {
        cols: 2,
        items: [
          ["nosebleed-cautery", "Cautery", "After the nose is numbed, the vessel that bleeds is sealed with a chemical or a small electrical tip."],
          ["nosebleed-nasal-packing", "Nasal packing", "A soft pack presses on the vessel while the bleeding is active."],
        ],
      },
      intro: "The nose is examined first to find the bleeding point.",
      cards: [
        [
          "Moisturising treatment",
          "Saline and a suitable ointment heal a dry, cracked lining."
        ],
        [
          "Tests and surgery",
          "Blood tests, a scan or endoscopic surgery are needed only in some patients, such as those with severe bleeding from the back of the nose."
        ]
      ]
    }
  ],
  warning: {
    heading: "When is a nosebleed an emergency?",
    intro: "Call 112 or go to the nearest emergency department if:",
    list: [
      "Bleeding has not stopped after 20 to 30 minutes of proper pressure.",
      "Blood is flowing heavily or running down the throat.",
      "You feel faint, pale, breathless or have chest pain.",
      "It follows a blow to the head or face.",
      "You take blood thinners or have a bleeding disorder and it does not stop quickly."
    ]
  },
  local: {
    label: "Nosebleed care",
    heading: "Nose bleeding doctor in South Delhi: Jasola, CR Park and Arjun Nagar",
    intro: "For active heavy bleeding, go to the nearest emergency department. Book the OPD for repeated or recent nosebleeds, and bring a list of your medicines.",
    jasola: "Daytime OPD every day, near Sarita Vihar, Shaheen Bagh and Okhla.",
    crPark: "Evening OPD, useful for schoolchildren with repeated nosebleeds.",
    arjunNagar: "Afternoon OPD every day, near Safdarjung Enclave and Green Park."
  },
  india: {
    heading: "Repeated nosebleeds: advice for patients across India",
    text: [
      "A video consultation can review your medicines, blood reports and scans if nosebleeds keep coming back.",
      "It is not suitable while you are bleeding. Use first aid and go to a hospital near you."
    ]
  },
  faqs: [
    {
      q: "Why does my child get nosebleeds at night?",
      a: "Dry air and nose picking or rubbing are the usual reasons. Keeping nails short and the nose moist often helps. See a doctor if it is frequent or heavy."
    },
    {
      q: "How do I choose the best doctor for nose bleeding in Delhi?",
      a: "There is no official ranking. Choose an ENT specialist who looks inside the nose for the bleeding point, checks your medicines and blood pressure, and explains prevention."
    },
    {
      q: "Should I tilt my head back during a nosebleed?",
      a: "No. Blood can run into the throat and cause choking or vomiting. Lean forward and pinch the soft part of the nose."
    },
    {
      q: "Is a nosebleed a sign of high blood pressure?",
      a: "Not always. High blood pressure can make bleeding last longer, so it should be checked."
    },
    {
      q: "Can a nosebleed be a sign of cancer?",
      a: "Rarely. Bleeding on one side with a blocked nose, facial numbness or a neck lump needs an early examination."
    },
    {
      q: "Does cautery hurt?",
      a: "The nose is numbed first. You may feel stinging or sneezing for a short time."
    }
  ],
  related: [
    [
      "Nasal blockage",
      "/conditions/nasal-blockage"
    ],
    [
      "Allergies",
      "/conditions/allergies"
    ],
    [
      "Septoplasty",
      "/specialities/septoplasty"
    ],
    [
      "Children's ENT",
      "/conditions/paediatric-ent"
    ],
    [
      "Nose and sinus",
      "/conditions/nose-sinus"
    ]
  ]
};

export const metadata = conditionMetadata(content);

export default function NosebleedPage() {
  return <ConditionGuide content={content} />;
}
