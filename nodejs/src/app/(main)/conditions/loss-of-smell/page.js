import ConditionGuide, { conditionMetadata } from "@/components/seo/ConditionGuide";

const content = {
  path: "/conditions/loss-of-smell",
  name: "Loss of smell",
  condition: {
    name: "Anosmia",
    alternateName: [
      "Loss of smell",
      "Hyposmia",
      "Smell loss"
    ]
  },
  title: "Loss of Smell Treatment in Delhi | Anosmia ENT Doctor",
  description: "Lost your smell after a cold, COVID, allergy or injury? Learn causes, tests and smell training. ENT clinics in Jasola, CR Park and Arjun Nagar, South Delhi.",
  h1: "Loss of Smell (Anosmia): Causes and Treatment in Delhi",
  hero: "loss-of-smell",
  lead: [
    "Smell can fade or disappear after a cold or COVID, with sinus disease or polyps, or after a head injury. Food then seems tasteless, because much of flavour comes from smell.",
    "Recovery depends on the cause. It is worth getting checked if smell has not returned within a few weeks."
  ],
  sections: [
    {
      heading: "Why have I lost my sense of smell?",
      figures: {
        cols: 3,
        items: [
          ["smell-normal", "Normal smell", "Scent rises to the smell nerve at the top of the nose. The nerve sends a signal to the brain."],
          ["smell-blocked-by-swelling-or-polyps", "Blocked nose", "Swelling or polyps stop scent from reaching the nerve."],
          ["smell-nerve-damaged", "Damaged nerve", "A virus or head injury can harm the nerve itself, so recovery is slower."],
        ],
      },
      cards: [
        [
          "Viral infection",
          "A cold, flu or COVID can injure the smell nerves. Many people recover over weeks or months."
        ],
        [
          "Sinusitis, allergy and polyps",
          "Swelling stops smells from reaching the nerve. This type often responds to treatment."
        ],
        [
          "Head injury",
          "A blow to the head can damage the fine smell nerves. Recovery is less certain."
        ],
        [
          "Age and brain conditions",
          "Smell declines with age. It can also be an early feature of Parkinson's or Alzheimer's disease, although most people with smell loss do not have these."
        ],
        [
          "Medicines and chemicals",
          "Some medicines, smoking and fumes can affect smell."
        ]
      ]
    },
    {
      heading: "How is smell loss tested?",
      list: [
        "A history of when and how the loss began.",
        "Nasal endoscopy to look for swelling, polyps or a blockage.",
        "A smell test with familiar odours.",
        "CT or MRI for selected patients, for example when there is no clear cause or there are nerve symptoms."
      ]
    },
    {
      heading: "Treatment for loss of smell",
      figures: {
        title: "Smell training: sniff each one for about 20 seconds, twice a day",
        cols: 4,
        compact: true,
        items: [
          ["smell-training-rose", "Rose"],
          ["smell-training-lemon", "Lemon"],
          ["smell-training-clove", "Clove"],
          ["smell-training-eucalyptus", "Eucalyptus"],
        ],
      },
      cards: [
        [
          "Treat the nose",
          "Steroid sprays, rinses, allergy care or polyp surgery may help when swelling is the cause."
        ],
        [
          "Smell training",
          "You sniff four different smells, such as rose, lemon, clove and eucalyptus, for about 20 seconds each, twice a day for at least three months. It is safe and helps some people."
        ],
        [
          "Check medicines",
          "Do not stop a medicine yourself. Ask your doctor if it could be the reason."
        ],
        [
          "Be careful with supplements",
          "Zinc and vitamins have not been proven to help most people. Zinc put inside the nose can itself harm smell."
        ]
      ]
    },
    {
      heading: "Staying safe without smell",
      list: [
        "Use a gas leak detector and a smoke alarm at home.",
        "Check dates on food and ask someone else to smell leftovers.",
        "Watch your salt and sugar, as people often add more to food that seems bland."
      ]
    }
  ],
  warning: {
    heading: "When should smell loss be checked quickly?",
    intro: "See a doctor promptly if smell loss comes with:",
    list: [
      "A recent head injury, or clear watery fluid from the nose.",
      "Severe headache, vision change, confusion or weakness.",
      "Blockage or bleeding on one side of the nose.",
      "Sudden loss with no cold, allergy or other clear reason."
    ]
  },
  local: {
    label: "Smell loss care",
    heading: "Loss of smell doctor in South Delhi: Jasola, CR Park and Arjun Nagar",
    intro: "Note the date it began and any illness or injury just before it.",
    jasola: "Daytime OPD every day, near Sarita Vihar, Okhla and Noida.",
    crPark: "Evening OPD for CR Park, Kalkaji and Greater Kailash.",
    arjunNagar: "Afternoon OPD for Safdarjung Enclave, Green Park and Hauz Khas."
  },
  india: {
    heading: "Smell loss consultation for patients across India",
    text: [
      "History, reports and smell training can be discussed well by video, so this is a good first step if you live outside Delhi.",
      "A nasal endoscopy is still needed in many cases. It can often be done in your own city."
    ]
  },
  faqs: [
    {
      q: "Can lost smell come back?",
      a: "Often, yes, especially after a viral infection or when swelling is treated. Recovery may be slow or partial, and in some people smell does not return."
    },
    {
      q: "How do I choose the best doctor for loss of smell in Delhi?",
      a: "There is no official ranking. Look for an ENT specialist who examines the nose with an endoscope, explains the likely cause and does not promise a sure cure."
    },
    {
      q: "How long does smell loss last after COVID or a cold?",
      a: "Most people improve within weeks to a few months. Some take a year or longer."
    },
    {
      q: "Does smell training really work?",
      a: "It helps some people, mainly after a viral infection. It needs daily practice for at least three months."
    },
    {
      q: "Why has my taste gone too?",
      a: "Flavour depends on smell. Sweet, salty, sour and bitter tastes are usually still present."
    },
    {
      q: "Can a sinus problem cause loss of smell?",
      a: "Yes. Long-term sinusitis and nasal polyps are common and treatable causes."
    }
  ],
  related: [
    [
      "Nasal polyps",
      "/conditions/nasal-polyps"
    ],
    [
      "Sinusitis",
      "/conditions/sinusitis"
    ],
    [
      "Allergies",
      "/conditions/allergies"
    ],
    [
      "Nasal blockage",
      "/conditions/nasal-blockage"
    ],
    [
      "Endoscopic sinus surgery",
      "/specialities/nose-sinus-rhinology"
    ]
  ]
};

export const metadata = conditionMetadata(content);

export default function LossOfSmellPage() {
  return <ConditionGuide content={content} />;
}
