import ConditionGuide, { conditionMetadata } from "@/components/seo/ConditionGuide";

const content = {
  path: "/patients-outside-delhi",
  name: "Patients outside Delhi",
  title: "ENT Doctor in India: Online Consultation & Surgery in Delhi",
  description: "Live outside Delhi? How to get an online ENT consultation, share reports, plan surgery in Delhi and arrange follow-up with Dr. Dhirendra Singh Kushwah.",
  h1: "ENT Consultation and Surgery for Patients Across India",
  hero: "online-ent-consultation",
  lead: [
    "You do not have to travel to Delhi just to find out whether you need to. Patients from any state can start with a video consultation and share their reports.",
    "If an examination or surgery in Delhi would help, the team will help you plan the visit. If a doctor near you can treat the problem, you will be told so."
  ],
  sections: [
    {
      heading: "How it works, step by step",
      cards: [
        [
          "1. Contact us",
          "Call or WhatsApp +91-9311449825. Tell us your city, your main problem and how long you have had it."
        ],
        [
          "2. Share your reports",
          "Send hearing tests, scans, prescriptions and past surgery notes. Clear photos or the original files are best."
        ],
        [
          "3. Video consultation",
          "Discuss your symptoms, the likely cause and the options. You may be asked to get a test in your own city first."
        ],
        [
          "4. Visit Delhi if needed",
          "You are examined in person and the plan is confirmed. The final decision about surgery is made only after this."
        ],
        [
          "5. Surgery and stay",
          "Surgery is planned at ORL International Hospital, Jasola. Ask how many days you should stay near the hospital."
        ],
        [
          "6. Follow-up",
          "Some check-ups can be done by video or with an ENT doctor near your home. Others need a visit."
        ]
      ]
    },
    {
      heading: "Which reports should I keep ready?",
      list: [
        "Ear problems: audiometry, tympanometry, and CT or MRI if done.",
        "Nose and sinus problems: CT scan images and endoscopy report.",
        "Snoring and sleep apnea: the full sleep study report.",
        "Throat, voice and neck problems: laryngoscopy video, ultrasound, FNAC or biopsy report.",
        "For everyone: a list of medicines, allergies, other illnesses and your insurance policy."
      ]
    },
    {
      heading: "What can and cannot be done by video?",
      cards: [
        [
          "Suitable for video",
          "Reviewing reports, a second opinion before surgery, allergy or tinnitus follow-up, and planning a visit."
        ],
        [
          "Needs an examination",
          "Ear wax or discharge, a new neck lump, lasting hoarseness, and any decision to operate."
        ]
      ]
    },
    {
      heading: "Problems for which patients often travel",
      intro: "Read about each treatment before you book.",
      list: [
        "Cochlear implant and other hearing surgery.",
        "Eardrum repair, mastoid surgery and stapedotomy.",
        "Endoscopic sinus surgery, including polyps that have returned.",
        "Skull base, thyroid and neck surgery."
      ],
      outro: "Ask the hospital desk about cost estimates and cashless insurance before you travel. Approval depends on your policy and insurer."
    }
  ],
  warning: {
    heading: "Do not wait for a video call",
    intro: "Go to the nearest hospital, or call 112, if you have:",
    list: [
      "Trouble breathing, or heavy bleeding from the nose or throat.",
      "Sudden hearing loss or sudden weakness of the face.",
      "Severe headache with fever, vision change or drowsiness.",
      "A battery or other object stuck in the ear, nose or throat."
    ]
  },
  local: {
    label: "ENT clinic",
    heading: "Where will I be seen in Delhi?",
    intro: "All three clinics are in South Delhi. Confirm the clinic and time by phone before you book tickets.",
    jasola: "The main centre for tests and surgery. It is a practical choice for patients who are travelling in.",
    crPark: "Evening OPD, useful if you reach Delhi during the day.",
    arjunNagar: "Afternoon OPD, close to Safdarjung Enclave and AIIMS."
  },
  india: {
    heading: "Book an online or in-person consultation",
    text: [
      "Fill in the form with your city, or send a WhatsApp message. The form accepts Indian mobile numbers.",
      "Patients outside India can contact us on WhatsApp at +91-9311449825."
    ]
  },
  faqs: [
    {
      q: "Can I consult an ENT doctor online from anywhere in India?",
      a: "Yes. Video consultation is available for patients in other cities and states. Call or WhatsApp +91-9311449825 to ask for a time."
    },
    {
      q: "How do I choose the best ENT doctor in India?",
      a: "There is no official ranking. Check the degree and medical council registration, ask about experience with your exact problem, and take a second opinion before major surgery."
    },
    {
      q: "How do I choose the best ENT surgeon in India for my operation?",
      a: "Ask how often the surgeon does this operation, what result is realistic for you, what the risks are and who will look after you when you return home."
    },
    {
      q: "How many days should I stay in Delhi for ENT surgery?",
      a: "It depends on the operation. Some patients can leave after a day or two, while others should stay a week or longer. Ask for advice for your own case before booking."
    },
    {
      q: "When can I fly after ear or sinus surgery?",
      a: "This varies with the surgery and healing. Do not fly until your surgeon has said it is safe."
    },
    {
      q: "Can I get a second opinion before surgery?",
      a: "Yes. Share your reports and the advice you have been given. An examination may still be needed."
    }
  ],
  related: [
    [
      "Cochlear implant",
      "/specialities/cochlear-hearing-implants"
    ],
    [
      "Tympanoplasty",
      "/specialities/tympanoplasty-surgery"
    ],
    [
      "Stapedotomy",
      "/specialities/stapedotomy-surgery"
    ],
    [
      "Sinus surgery",
      "/specialities/nose-sinus-rhinology"
    ],
    [
      "Surgery cost and insurance",
      "/surgery"
    ],
    [
      "Hospital facilities",
      "/facilities"
    ]
  ]
};

export const metadata = conditionMetadata(content);

export default function PatientsOutsideDelhiPage() {
  return <ConditionGuide content={content} />;
}
