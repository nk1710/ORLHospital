import ConditionGuide, { conditionMetadata } from "@/components/seo/ConditionGuide";

const content = {
  path: "/conditions/snoring-sleep-apnea",
  name: "Snoring and sleep apnea",
  condition: { name: "Obstructive sleep apnea", alternateName: ["Sleep apnoea", "OSA", "Snoring"] },
  title: "Snoring & Sleep Apnea Treatment in Delhi | Dr. D.S. Kushwah",
  description:
    "Loud snoring, choking at night or daytime sleepiness? Learn about sleep apnea tests, CPAP and surgery. ENT clinics in Jasola, CR Park and Arjun Nagar, South Delhi.",
  h1: "Snoring and Sleep Apnea Treatment in Delhi",
  hero: "snoring-at-night",
  lead: [
    "Snoring happens when air passes through a narrow part of the nose or throat and makes the soft tissues vibrate. Many people snore now and then, and it is often harmless.",
    "Loud snoring on most nights, with pauses in breathing, gasping or daytime sleepiness, can be a sign of obstructive sleep apnea (OSA). OSA needs proper testing because untreated disease is linked with high blood pressure, heart problems and road accidents.",
  ],
  sections: [
    {
      heading: "Is it simple snoring or sleep apnea?",
      figures: {
        cols: 3,
        items: [
          ["airway-normal-breathing", "Normal breathing", "The throat stays open and air moves quietly."],
          ["airway-snoring", "Snoring", "The throat is narrow. The soft palate vibrates and makes the sound."],
          ["airway-sleep-apnea", "Sleep apnea", "The throat closes, breathing stops for some seconds and oxygen can fall."],
        ],
      },
      intro: "You cannot tell from the sound alone. These signs make sleep apnea more likely, and a bed partner often notices them first.",
      list: [
        "Loud snoring on most nights.",
        "Pauses in breathing, followed by a snort, gasp or choking sound.",
        "Waking up tired, or with a headache or dry mouth.",
        "Feeling sleepy while reading, watching TV, working or driving.",
        "Poor concentration, irritability or low mood.",
        "Passing urine several times at night.",
        "High blood pressure that is hard to control.",
      ],
    },
    {
      heading: "What causes snoring?",
      intro: "The narrow point may be in the nose, behind the palate, or behind the tongue. Often it is more than one place.",
      cards: [
        ["Blocked nose", "A bent septum, allergy, enlarged turbinates or nasal polyps can make you breathe through the mouth and snore."],
        ["Large tonsils or adenoids", "This is the most common cause in children, and it can affect adults too."],
        ["Palate, tongue and jaw shape", "A long soft palate, a large tongue base or a small lower jaw leaves less room for air."],
        ["Body weight", "Extra weight around the neck narrows the airway. Slim people can also have sleep apnea."],
        ["Alcohol and sedatives", "They relax the throat muscles, so snoring and apnea get worse."],
        ["Sleeping on the back", "The tongue and palate fall backwards. Some people snore only in this position."],
      ],
    },
    {
      heading: "How is sleep apnea tested?",
      cards: [
        ["ENT examination", "The nose, palate, tonsils, tongue and jaw are examined. A thin camera may be passed through the nose to see where the airway narrows."],
        ["Sleep study", "This test records breathing, oxygen and other signals while you sleep. It confirms sleep apnea and shows how severe it is. It can be done in a sleep laboratory or, for selected patients, at home."],
        ["Other checks", "Blood pressure, weight and thyroid function may be checked. In selected patients, sleep endoscopy under sedation helps to plan surgery."],
      ],
    },
    {
      heading: "What are the treatment options for snoring and sleep apnea?",
      figures: {
        cols: 2,
        items: [
          ["sleep-on-your-side", "Sleeping on the side", "The tongue falls back less, so the throat stays more open. This helps some people."],
          ["cpap-machine", "CPAP machine", "CPAP gently pushes air through a mask to keep the throat open. It is the standard treatment for moderate and severe sleep apnea."],
        ],
      },
      intro: "The right choice depends on the sleep study, the place of blockage and your general health. Many people need a combination.",
      cards: [
        ["Lifestyle changes", "Losing weight if needed, avoiding alcohol in the evening, stopping smoking and sleeping on your side can all help."],
        ["Treating the nose", "Medicines for allergy, or surgery for a bent septum or polyps, can improve airflow and make CPAP easier to use. Nasal treatment alone does not usually cure sleep apnea."],
        ["Oral appliance", "A custom device made by a trained dentist holds the lower jaw forward. It can suit snoring and mild to moderate sleep apnea."],
        ["Surgery", "Options include surgery on the tonsils, palate, tongue base or nose. It is considered for selected patients, often when CPAP has not worked or there is a clear blockage. Results vary, so a repeat sleep study is usually advised."],
      ],
    },
    {
      heading: "Snoring in children",
      intro: "A child who snores on most nights should be seen by an ENT doctor. Large adenoids and tonsils are the usual reason.",
      list: [
        "Look for mouth breathing, restless sleep, pauses in breathing, sweating at night or bed-wetting.",
        "During the day there may be poor attention, hyperactivity or slow weight gain, not only sleepiness.",
        "Treatment may be medicine, observation, or removal of the adenoids and tonsils, depending on the findings.",
      ],
    },
  ],
  warning: {
    heading: "When should you not wait?",
    intro: "Get medical help soon if you or a family member notices any of these:",
    list: [
      "Falling asleep while driving or using machines. Do not drive until you have been assessed.",
      "Long pauses in breathing or blue lips during sleep. Call emergency services on 112 if the person cannot be woken or is struggling to breathe.",
      "Chest pain, or waking up breathless.",
      "A child who struggles to breathe during sleep.",
    ],
  },
  local: {
    label: "Snoring and sleep apnea care",
    heading: "Snoring doctor in South Delhi: Jasola, CR Park and Arjun Nagar",
    intro:
      "If possible, bring your bed partner and a short phone video of your snoring. Both help the doctor.",
    jasola:
      "ORL International Hospital has ENT OPD and operation theatres, so airway surgery can be planned here if it is advised. It is easy to reach from Sarita Vihar, Okhla, Noida and Faridabad.",
    crPark:
      "Evening visits suit working couples from CR Park, Kalkaji, Greater Kailash and Alaknanda who want to come together.",
    arjunNagar:
      "Afternoon visits for patients from Safdarjung Enclave, Green Park, Hauz Khas and R.K. Puram.",
  },
  india: {
    heading: "Sleep apnea advice for patients across India",
    text: [
      "Patients from other states can start with a video consultation. If you already have a sleep study, keep the full report ready, as the summary page alone may not be enough.",
      "A sleep study can often be done in your own city before you travel. You would need to visit Delhi only if an airway examination or surgery with us is planned.",
      "Dr. Kushwah has trained in sleep medicine and surgery at the Asian Sleep Centre, Singapore.",
    ],
  },
  faqs: [
    { q: "Which doctor treats snoring?", a: "An ENT specialist is a good starting point because the blockage is in the nose or throat. A sleep physician, chest physician or dentist may also be part of your care, depending on the result of the sleep study." },
    { q: "Can snoring be cured permanently?", a: "Sometimes, if there is one clear cause such as large tonsils. For many people snoring is controlled, not cured, and it can return with weight gain or age. Be careful with any promise of a permanent cure." },
    { q: "How do I choose the best snoring or sleep apnea doctor in Delhi?", a: "There is no official ranking of doctors. Choose a qualified specialist who examines the airway, asks for a sleep study before advising surgery for sleep apnea, and discusses CPAP and other options along with surgery." },
    { q: "Do I need a sleep study if I only snore?", a: "Not always. It is advised if you also have pauses in breathing, choking, daytime sleepiness or high blood pressure, and usually before snoring surgery." },
    { q: "Can sleep apnea be treated without CPAP?", a: "Yes, in some patients. Weight loss, side sleeping, an oral appliance or surgery may work, depending on severity. For moderate or severe sleep apnea, CPAP is usually offered first." },
    { q: "Will septoplasty stop my snoring?", a: "It may reduce snoring if a bent septum is the main problem. It does not usually cure sleep apnea, because the throat is also involved in most people." },
    { q: "Does health insurance cover sleep apnea treatment?", a: "Cover differs between policies, and some have waiting periods or do not pay for CPAP machines. Ask your insurer or the hospital desk before planning treatment." },
  ],
  related: [
    ["Nasal blockage", "/conditions/nasal-blockage"],
    ["Septoplasty", "/specialities/septoplasty"],
    ["Tonsillectomy", "/specialities/tonsillectomy-surgery"],
    ["Children's ENT", "/conditions/paediatric-ent"],
    ["Allergies", "/conditions/allergies"],
  ],
};

export const metadata = conditionMetadata(content);

export default function SnoringSleepApneaPage() {
  return <ConditionGuide content={content} />;
}
