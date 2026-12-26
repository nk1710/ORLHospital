import ConditionGuide, { conditionMetadata } from "@/components/seo/ConditionGuide";

const content = {
  path: "/conditions/nasal-polyps",
  name: "Nasal polyps",
  condition: {
    name: "Nasal polyps",
    alternateName: [
      "Nose polyps",
      "Nasal polyposis"
    ]
  },
  title: "Nasal Polyps Treatment in Delhi | Dr. D.S. Kushwah",
  description: "Blocked nose and loss of smell? Learn about nasal polyp symptoms, sprays, FESS surgery and recurrence. ENT clinics in Jasola, CR Park and Arjun Nagar, South Delhi.",
  h1: "Nasal Polyps Treatment in Delhi",
  hero: "nasal-polyps",
  lead: [
    "Nasal polyps are soft, pale swellings that grow from the lining of the nose and sinuses. They are usually not cancer.",
    "They form because of long-term inflammation. Medicines control many cases, and surgery helps when medicines are not enough. Polyps can return, so long-term care matters."
  ],
  sections: [
    {
      heading: "Symptoms of nasal polyps",
      list: [
        "A blocked nose on both sides that does not clear.",
        "Reduced or lost sense of smell and taste.",
        "A runny nose or mucus dripping into the throat.",
        "Pressure in the face.",
        "Snoring and mouth breathing."
      ]
    },
    {
      heading: "Who gets nasal polyps?",
      intro: "Anyone can, but they are mostly seen in adults with long-term sinus inflammation.",
      cards: [
        [
          "Asthma",
          "Polyps and asthma often occur together, and treating one can help the other."
        ],
        [
          "Aspirin sensitivity",
          "Some people with polyps get wheezing after aspirin or similar painkillers. Tell your doctor if this happens."
        ],
        [
          "Fungal allergy",
          "Allergic fungal sinusitis is a known cause in India and usually needs surgery along with medicines."
        ],
        [
          "Children",
          "Polyps are uncommon in children, who may need tests for conditions such as cystic fibrosis."
        ]
      ]
    },
    {
      heading: "Tests for nasal polyps",
      figures: {
        title: "What the doctor sees through the endoscope",
        cols: 2,
        items: [
          ["endoscope-view-healthy-nose", "Healthy nose", "The doctor sees an open passage."],
          ["endoscope-view-nasal-polyps", "Nose with polyps", "Pale, shiny swellings fill the passage."],
        ],
      },
      list: [
        "Nasal endoscopy to see the size and position of the polyps.",
        "CT scan of the sinuses, mainly before surgery or when the diagnosis is unclear.",
        "Allergy or asthma tests, if your history suggests them.",
        "Biopsy, when a growth is on one side only or looks unusual."
      ]
    },
    {
      heading: "Treatment: medicines, FESS and follow-up",
      figures: {
        cols: 1,
        items: [
          ["fess-endoscopic-sinus-surgery", "How FESS works", "A thin camera and small instruments go in through the nostril, so there is no cut on the face. The polyps are removed and the sinus openings are widened so that sprays can reach them."],
        ],
      },
      cards: [
        [
          "Steroid sprays and rinses",
          "Daily nasal steroid sprays or rinses are the base of treatment. They work slowly and need the right technique."
        ],
        [
          "Short steroid tablet course",
          "This can shrink large polyps for a while. It is not for repeated or long use because of side effects."
        ],
        [
          "FESS surgery",
          "Endoscopic sinus surgery is considered when medicines are not enough. The picture above shows how it is done."
        ],
        [
          "Injections (biologics)",
          "These may be an option for severe polyps that return despite other care. They are costly and need specialist review."
        ]
      ],
      outro: "Surgery does not end the tendency to form polyps. Regular rinses, sprays and check-ups lower the chance of return."
    }
  ],
  warning: {
    heading: "When should you see a doctor quickly?",
    intro: "Get medical help soon if you have:",
    list: [
      "A blockage, growth or bleeding on one side of the nose only.",
      "Swelling around the eye, double vision or reduced vision.",
      "Severe headache with fever or a stiff neck.",
      "Wheezing or trouble breathing after a painkiller. Call 112."
    ]
  },
  local: {
    label: "Nasal polyp care",
    heading: "Nasal polyp doctor in South Delhi: Jasola, CR Park and Arjun Nagar",
    intro: "Bring your CT scan images and the names of any sprays you have used.",
    jasola: "ENT OPD and operation theatres in one place if FESS is advised.",
    crPark: "Evening visits for follow-up and spray review, near Kalkaji and Greater Kailash.",
    arjunNagar: "Afternoon visits near Safdarjung Enclave, Green Park and Hauz Khas."
  },
  india: {
    heading: "Nasal polyp opinion for patients across India",
    text: [
      "Share your CT images, endoscopy report and past surgery notes for a video consultation, especially if polyps have returned after surgery elsewhere.",
      "If surgery in Delhi is planned, ask how many days to stay for nasal cleaning and checks."
    ]
  },
  faqs: [
    {
      q: "Can nasal polyps be cured without surgery?",
      a: "Small polyps can often be controlled with steroid sprays and rinses. Large polyps, or those that do not respond, may need surgery. Control is a more realistic aim than permanent cure."
    },
    {
      q: "How do I choose the best doctor for nasal polyps in Delhi?",
      a: "There is no official ranking. Look for an ENT specialist who does nasal endoscopy, tries proper medical treatment, performs FESS regularly and plans follow-up."
    },
    {
      q: "Do nasal polyps turn into cancer?",
      a: "Common polyps on both sides very rarely do. A growth on one side needs checking because it may be a different disease."
    },
    {
      q: "Will my smell return after polyp treatment?",
      a: "It often improves, but not in everyone. Long-standing loss may recover only in part."
    },
    {
      q: "How often do polyps come back?",
      a: "It varies widely. The chance is higher with asthma, aspirin sensitivity or fungal allergy, and when sprays are stopped."
    },
    {
      q: "Are nasal polyps the same as turbinates?",
      a: "No. Turbinates are normal structures inside the nose that can swell. They are often mistaken for polyps."
    }
  ],
  related: [
    [
      "Sinusitis",
      "/conditions/sinusitis"
    ],
    [
      "Loss of smell",
      "/conditions/loss-of-smell"
    ],
    [
      "Allergies",
      "/conditions/allergies"
    ],
    [
      "Endoscopic sinus surgery",
      "/specialities/nose-sinus-rhinology"
    ],
    [
      "FESS cost",
      "/surgery/sinus-fess-cost-delhi"
    ]
  ]
};

export const metadata = conditionMetadata(content);

export default function NasalPolypsPage() {
  return <ConditionGuide content={content} />;
}
