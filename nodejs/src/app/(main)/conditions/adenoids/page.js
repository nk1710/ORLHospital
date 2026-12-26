import ConditionGuide, { conditionMetadata } from "@/components/seo/ConditionGuide";

const content = {
  path: "/conditions/adenoids",
  name: "Adenoids",
  condition: {
    name: "Adenoid hypertrophy",
    alternateName: [
      "Enlarged adenoids",
      "Adenoids in children"
    ]
  },
  title: "Adenoids Treatment in Delhi | Child ENT Doctor",
  description: "Child snoring, breathing through the mouth or often having ear trouble? Learn adenoid symptoms, medicines and surgery. ENT clinics in Jasola, CR Park, Arjun Nagar.",
  h1: "Adenoids in Children: Symptoms and Treatment in Delhi",
  hero: "child-mouth-breathing-snoring",
  lead: [
    "Adenoids are a small pad of tissue behind the nose. They help fight germs in early childhood and usually shrink by the teenage years.",
    "When they become too large, they block the nose and can affect sleep, hearing and growth. Many children improve with time or medicine. Some need surgery."
  ],
  sections: [
    {
      heading: "Signs of enlarged adenoids",
      figures: {
        cols: 2,
        items: [
          ["adenoids-normal", "Normal adenoids", "There is space behind the nose, so air passes freely."],
          ["adenoids-enlarged", "Enlarged adenoids", "The space is blocked, so the child breathes through the mouth and snores."],
        ],
      },
      list: [
        "Breathing through the mouth, day and night.",
        "Snoring, restless sleep or pauses in breathing.",
        "A blocked or runny nose that keeps coming back.",
        "Nasal or \"blocked\" speech.",
        "Repeated ear infections, or turning up the TV because of fluid in the ear.",
        "Tiredness, poor attention or irritability during the day."
      ]
    },
    {
      heading: "How are adenoids checked?",
      figures: {
        cols: 1,
        items: [
          ["adenoid-nasal-endoscopy", "What nasal endoscopy shows", "A thin camera goes in through the nostril and shows the adenoids at the back of the nose. The doctor can see how much of the space is blocked. Many children manage it with gentle preparation."],
        ],
      },
      intro: "Adenoids cannot be seen by simply looking in the mouth.",
      cards: [
        [
          "X-ray",
          "A side-view X-ray of the neck may be used when endoscopy is not possible."
        ],
        [
          "Hearing tests",
          "Audiometry and tympanometry check for fluid behind the eardrum."
        ],
        [
          "Sleep study",
          "This may be advised if sleep apnea is suspected and the picture is not clear."
        ]
      ]
    },
    {
      heading: "Treatment for adenoids in children",
      cards: [
        [
          "Watchful waiting",
          "Mild symptoms are often observed for a few months, because adenoids shrink with age."
        ],
        [
          "Medicines",
          "A steroid nasal spray and allergy treatment help some children. Antibiotics are used only for a bacterial infection."
        ],
        [
          "Adenoidectomy",
          "The adenoids are removed through the mouth under general anaesthesia. It is considered for sleep apnea, lasting blockage or repeated ear fluid. Coblation is one of the techniques used."
        ],
        [
          "Tonsils or grommets",
          "Some children also need tonsil removal or small ear tubes at the same time. The doctor will explain why."
        ]
      ],
      outro: "Most children go home the same day or the next day and recover within about a week. Bleeding, infection, a short-term change in voice and regrowth are possible."
    }
  ],
  warning: {
    heading: "When does a child need urgent care?",
    intro: "Go to the nearest emergency department if your child:",
    list: [
      "Struggles to breathe, or has blue lips.",
      "Has long pauses in breathing during sleep.",
      "Has bleeding from the nose or mouth after surgery.",
      "Is very drowsy, cannot drink, or has a high fever with neck stiffness."
    ]
  },
  local: {
    label: "Adenoid treatment",
    heading: "Adenoid doctor in South Delhi: Jasola, CR Park and Arjun Nagar",
    intro: "A phone video of your child sleeping is very useful. Bring it along with any hearing test.",
    jasola: "Operation theatres are available here if surgery is advised. Convenient for families from Sarita Vihar, Okhla and Noida.",
    crPark: "Evening OPD after school for families in CR Park, Kalkaji and Greater Kailash.",
    arjunNagar: "Afternoon OPD for families near Safdarjung Enclave, Green Park and Hauz Khas."
  },
  india: {
    heading: "Adenoid advice for families across India",
    text: [
      "Parents outside Delhi can start with a video consultation. Share the sleep video, X-ray and hearing test.",
      "You will be told whether a trial of medicine near home is reasonable or whether an examination is needed first."
    ]
  },
  faqs: [
    {
      q: "Can adenoids be treated without surgery?",
      a: "Yes, many children improve with time, a nasal steroid spray or allergy treatment. Surgery is considered when breathing, sleep or hearing is clearly affected."
    },
    {
      q: "How do I choose the best adenoid doctor in Delhi?",
      a: "There is no official ranking. Look for a qualified ENT specialist with experience in children, who checks hearing and sleep and explains both waiting and surgery."
    },
    {
      q: "At what age do adenoids shrink?",
      a: "They are usually largest between about 3 and 7 years of age and shrink through later childhood and the teenage years."
    },
    {
      q: "Does removing adenoids weaken immunity?",
      a: "Studies have not shown a clear, important loss of immunity for most children, as other tissues do the same job. Discuss the benefits and risks for your child with the doctor."
    },
    {
      q: "Can adenoids grow back?",
      a: "Sometimes, mostly in very young children. Only a small number need surgery again."
    },
    {
      q: "Can enlarged adenoids affect hearing?",
      a: "Yes. They can block the tube that airs the middle ear, so fluid collects and hearing becomes dull."
    }
  ],
  related: [
    [
      "Children's ENT",
      "/conditions/paediatric-ent"
    ],
    [
      "Tonsillitis",
      "/conditions/tonsillitis"
    ],
    [
      "Snoring and sleep apnea",
      "/conditions/snoring-sleep-apnea"
    ],
    [
      "Ear infections",
      "/conditions/ear-infections"
    ],
    [
      "Tonsillectomy",
      "/specialities/tonsillectomy-surgery"
    ]
  ]
};

export const metadata = conditionMetadata(content);

export default function AdenoidsPage() {
  return <ConditionGuide content={content} />;
}
