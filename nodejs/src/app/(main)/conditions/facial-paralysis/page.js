import ConditionGuide, { conditionMetadata } from "@/components/seo/ConditionGuide";

const content = {
  path: "/conditions/facial-paralysis",
  name: "Facial paralysis",
  condition: {
    name: "Facial nerve paralysis",
    alternateName: [
      "Bell's palsy",
      "Facial palsy",
      "Facial weakness"
    ]
  },
  title: "Facial Paralysis Treatment in Delhi | Bell's Palsy",
  description: "Sudden weakness on one side of the face? Know how to spot a stroke, what Bell's palsy is, and why early treatment matters. ENT clinics in South Delhi.",
  h1: "Facial Paralysis and Bell's Palsy Treatment in Delhi",
  lead: [
    "Sudden weakness of the face can be a stroke. If the face droops with arm or leg weakness, trouble speaking, confusion or loss of balance, call 112 at once.",
    "When the facial nerve alone is affected, the most common cause is Bell's palsy. Early treatment, ideally within 72 hours, gives a better chance of full recovery."
  ],
  sections: [
    {
      heading: "Signs of facial nerve weakness",
      list: [
        "One side of the face droops, and the smile is uneven.",
        "The eye does not close fully, and may be dry or watery.",
        "The forehead does not wrinkle on the weak side.",
        "Food or water leaks from the corner of the mouth.",
        "Pain behind the ear, altered taste or sounds seeming too loud."
      ],
      outro: "In a stroke the forehead often still moves, but you should not rely on this at home. Get urgent medical help for any sudden facial weakness."
    },
    {
      heading: "What causes facial paralysis?",
      intro: "The facial nerve passes through the ear bone and the parotid gland, so an ear examination is important.",
      cards: [
        [
          "Bell's palsy",
          "The nerve swells, probably after a viral trigger. It develops over hours to about three days."
        ],
        [
          "Ramsay Hunt syndrome",
          "Shingles of the nerve causes ear pain and blisters, and may affect hearing and balance."
        ],
        [
          "Ear disease",
          "Severe middle-ear infection or cholesteatoma can damage the nerve and may need urgent surgery."
        ],
        [
          "Injury",
          "A skull fracture, deep cut or surgery can affect the nerve."
        ],
        [
          "Tumours",
          "Slow or repeated weakness may come from a growth on the nerve or in the parotid gland."
        ]
      ]
    },
    {
      heading: "How is facial paralysis treated?",
      cards: [
        [
          "Steroid tablets",
          "For Bell's palsy, steroids work best when started within 72 hours. They must be prescribed by a doctor, especially if you have diabetes."
        ],
        [
          "Antiviral medicine",
          "This is used for Ramsay Hunt syndrome and may be added in severe cases."
        ],
        [
          "Eye care",
          "Lubricating drops by day, and ointment with the eye taped shut at night, protect the cornea."
        ],
        [
          "Facial exercises",
          "A trained therapist can guide gentle exercises. Strong electrical stimulation is not routinely advised."
        ],
        [
          "Surgery",
          "It is needed only for some causes, such as cholesteatoma, injury or a tumour, or for lasting weakness."
        ]
      ],
      outro: "Most people with Bell's palsy start to improve within a few weeks, and many recover fully in three to six months. If there is no improvement by three months, more tests are needed."
    }
  ],
  warning: {
    heading: "When is facial weakness an emergency?",
    intro: "Call 112 or go to the nearest hospital immediately for:",
    list: [
      "Weakness or numbness of an arm or leg.",
      "Slurred speech, confusion or trouble understanding.",
      "Sudden severe headache, double vision or loss of balance.",
      "Facial weakness after a head injury.",
      "Facial weakness with ear discharge, high fever or severe ear pain."
    ]
  },
  local: {
    label: "Facial paralysis care",
    heading: "Facial paralysis doctor in South Delhi: Jasola, CR Park and Arjun Nagar",
    intro: "Once a stroke has been ruled out, come as early as you can. Do not wait for a convenient day.",
    jasola: "Morning and afternoon OPD every day, so early review is possible.",
    crPark: "Evening OPD from Monday to Saturday for early review or follow-up.",
    arjunNagar: "Afternoon OPD every day, near Safdarjung Enclave and Green Park."
  },
  india: {
    heading: "Facial paralysis: advice for patients across India",
    text: [
      "New facial weakness must be seen in person at the nearest hospital. Do not wait for a video call or travel to Delhi first.",
      "A video consultation can help later, for a second opinion on slow recovery, ear disease or scan results."
    ]
  },
  faqs: [
    {
      q: "Is Bell's palsy a stroke?",
      a: "No. Bell's palsy affects the facial nerve only. A stroke affects the brain and may cause arm weakness or speech trouble. Because they can look alike, sudden facial weakness needs urgent assessment."
    },
    {
      q: "How do I choose the best doctor for facial paralysis in Delhi?",
      a: "There is no official ranking. After stroke is ruled out, choose an ENT specialist or neurologist who examines the ear and parotid gland, starts treatment early and protects the eye."
    },
    {
      q: "How long does Bell's palsy take to recover?",
      a: "Improvement often starts within two to three weeks. Many people recover in three to six months, and a few have lasting weakness."
    },
    {
      q: "Can an ear infection cause facial paralysis?",
      a: "Yes. This is uncommon but serious, and it needs urgent ENT care."
    },
    {
      q: "Should I do facial massage or electrical stimulation?",
      a: "Gentle guided exercises are reasonable. Avoid strong stimulation unless a specialist advises it."
    },
    {
      q: "Can facial paralysis happen again?",
      a: "Bell's palsy can return in a small number of people. Repeated weakness needs tests to look for another cause."
    }
  ],
  related: [
    [
      "Neuro-otology",
      "/specialities/neuro-otology"
    ],
    [
      "Ear infections",
      "/conditions/ear-infections"
    ],
    [
      "Mastoidectomy",
      "/specialities/mastoidectomy"
    ],
    [
      "Skull base surgery",
      "/specialities/skull-base-surgery"
    ],
    [
      "Hearing loss",
      "/conditions/hearingloss"
    ]
  ]
};

export const metadata = conditionMetadata(content);

export default function FacialParalysisPage() {
  return <ConditionGuide content={content} />;
}
