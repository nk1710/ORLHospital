import ConditionGuide, { conditionMetadata } from "@/components/seo/ConditionGuide";

const content = {
  path: "/conditions/thyroid-neck-lump",
  name: "Thyroid and neck lump",
  condition: {
    name: "Neck mass",
    alternateName: [
      "Neck lump",
      "Thyroid nodule",
      "Goitre"
    ]
  },
  title: "Thyroid & Neck Lump Doctor in Delhi | Dr. D.S. Kushwah",
  description: "Found a lump in the neck or a thyroid nodule? Learn the causes, ultrasound and FNAC tests, and when surgery is needed. ENT clinics in Jasola, CR Park, Arjun Nagar.",
  h1: "Thyroid Swelling and Neck Lump: Tests and Treatment in Delhi",
  hero: "thyroid-nodule-in-neck",
  lead: [
    "A lump in the neck is common, and most are not cancer. It may be a swollen lymph node, a thyroid nodule, a salivary gland swelling or a cyst.",
    "A lump that lasts more than three weeks should be examined, even if it does not hurt."
  ],
  sections: [
    {
      heading: "Common causes of a neck lump",
      figures: {
        cols: 1,
        items: [
          ["where-neck-lumps-appear", "Where is the lump?", "The place gives the doctor a clue, but it does not prove the cause. Any lump that lasts more than three weeks needs a check."],
        ],
      },
      cards: [
        [
          "Lymph nodes",
          "They swell with throat, dental or scalp infections. Tuberculosis is also an important cause in India."
        ],
        [
          "Thyroid nodule or goitre",
          "This sits low in the front of the neck and moves up when you swallow. Most nodules are benign."
        ],
        [
          "Salivary gland swelling",
          "A stone or infection often causes pain at mealtimes. A slow, painless lump may be a tumour."
        ],
        [
          "Cysts",
          "Some people are born with a cyst that appears or gets infected later."
        ],
        [
          "Cancer",
          "Cancer of the mouth, throat, thyroid or lymph system can first show as a neck lump. Tobacco raises the risk of mouth and throat cancer."
        ]
      ]
    },
    {
      heading: "Which tests are needed?",
      figures: {
        cols: 2,
        items: [
          ["neck-ultrasound", "Ultrasound", "A smooth probe slides over the neck. It uses sound waves, not X-rays."],
          ["neck-lump-fnac-needle-test", "Needle test (FNAC)", "A thin needle takes a few cells, which are checked under a microscope."],
        ],
      },
      list: [
        "Examination of the neck, mouth, throat and voice box.",
        "Ultrasound of the neck, usually the first scan.",
        "Thyroid blood tests when the thyroid is involved.",
        "Fine needle test (FNAC), which takes a few cells from the lump.",
        "CT, MRI or biopsy for selected patients."
      ]
    },
    {
      heading: "Treatment options",
      intro: "Treatment follows the test results. Many lumps need no operation.",
      cards: [
        [
          "Medicines",
          "Infections and tuberculosis are treated with the right medicines. An overactive or underactive thyroid is usually managed with a physician or endocrinologist."
        ],
        [
          "Observation",
          "Small nodules that look benign can be followed with ultrasound."
        ],
        [
          "Thyroid surgery",
          "Part or all of the thyroid is removed for cancer, suspicious results, pressure on the windpipe or food pipe, or some overactive glands."
        ],
        [
          "Other neck surgery",
          "Cysts, salivary tumours and selected nodes may need removal."
        ]
      ],
      outro: "Before thyroid surgery, ask about risks to the voice nerve, low calcium, bleeding, the scar and lifelong thyroid tablets."
    }
  ],
  warning: {
    heading: "Warning signs that need an early visit",
    intro: "See a doctor within days if a neck lump comes with any of these. Go to an emergency department for trouble breathing or fast-growing swelling.",
    list: [
      "A hard, fixed or growing lump.",
      "Hoarse voice for more than three weeks.",
      "Trouble or pain when swallowing.",
      "A mouth ulcer that does not heal, or blood in the saliva.",
      "Weight loss, night sweats or long fever."
    ]
  },
  local: {
    label: "Neck lump check",
    heading: "Thyroid and neck lump doctor in South Delhi: Jasola, CR Park and Arjun Nagar",
    intro: "Bring thyroid reports, ultrasound images and any needle test result.",
    jasola: "Hospital OPD with operation theatres, for patients who may need surgery.",
    crPark: "Evening OPD to review reports, near Kalkaji, Greater Kailash and Nehru Place.",
    arjunNagar: "Afternoon OPD near Safdarjung Enclave, Green Park and Bhikaji Cama Place."
  },
  india: {
    heading: "Second opinion on thyroid or neck surgery across India",
    text: [
      "If you have been advised surgery in another city, you can share your ultrasound, FNAC and blood reports for a video opinion.",
      "For suspected cancer, do not let travel plans delay care. Tests can start near home."
    ]
  },
  faqs: [
    {
      q: "Which doctor should I see for a neck lump?",
      a: "An ENT or head and neck specialist can examine the neck together with the mouth, throat and voice box, where the cause is often found."
    },
    {
      q: "How do I choose the best thyroid surgeon in Delhi?",
      a: "There is no official ranking. Ask how often the surgeon performs thyroid operations, how the voice nerve and calcium glands are protected, and why surgery is better than observation for you."
    },
    {
      q: "Does every thyroid nodule need surgery?",
      a: "No. Most are benign and only need follow-up. Surgery depends on the ultrasound, FNAC, size and symptoms."
    },
    {
      q: "Does FNAC spread cancer?",
      a: "This is a common fear, but spread along the needle track is extremely rare. The test helps avoid unnecessary surgery."
    },
    {
      q: "Will I need tablets after thyroid surgery?",
      a: "If the whole thyroid is removed, yes, daily for life. After partial removal, some people need them."
    },
    {
      q: "Is a painless lump safe?",
      a: "Not always. Painless lumps can be harmless or serious, so a lump that stays more than three weeks needs a check."
    }
  ],
  related: [
    [
      "Head and neck surgery",
      "/specialities/head-neck-surgery"
    ],
    [
      "Voice disorders",
      "/conditions/voice-disorders"
    ],
    [
      "Throat and voice",
      "/conditions/voice-throat-disorders-treatment-delhi"
    ],
    [
      "Tonsillitis",
      "/conditions/tonsillitis"
    ]
  ]
};

export const metadata = conditionMetadata(content);

export default function ThyroidNeckLumpPage() {
  return <ConditionGuide content={content} />;
}
