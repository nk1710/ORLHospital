import { SHARE_IMAGES } from "@/lib/seo-image";
import React from 'react';
import {
  Ear, Headphones, ShieldAlert, Award, Calendar,
  Activity, Zap, Info, MapPin, Phone, Mail, ChevronRight, Stethoscope,
  AlertTriangle, Baby, Mic, Volume2, VolumeX, EarOff
} from "lucide-react";
import { DoctorImage, FaqAccordion } from "@/components/ui/custom";

export async function generateMetadata() {
  const url = "https://www.drdhirendrasinghkushwah.com/conditions";

  return {
    title:
      "ENT Conditions We Treat in Delhi | Dr. D.S. Kushwah",
    description:
      "Suffering from hearing loss, ear infections, sinus pressure, sleep apnea, or voice disorders? Consult Dr.(Prof.) Dhirendra Singh Kushwah, senior ENT surgeon in New Delhi. Comprehensive care for children and adults.",
    keywords: [
      "ENT conditions Delhi",
      "Ear infection treatment Delhi",
      "Hearing loss treatment",
      "Sinusitis treatment Delhi",
      "Tinnitus specialist South Delhi",
      "Deviated septum DNS treatment",
      "Dr Dhirendra Singh Kushwah conditions",
    ],
    authors: [{ name: "Dr.(Prof.) Dhirendra Singh Kushwah" }],
    alternates: {
      canonical: url,
    },
    openGraph: {
      images: SHARE_IMAGES,
      title: "ENT Conditions & Treatments | Dr.(Prof.) Dhirendra Singh Kushwah",
      description:
        "Comprehensive diagnosis and evidence-based treatments for ear, nose, throat, and balance conditions across Delhi NCR.",
      url: url,
      siteName: "Dr.(Prof.) Dhirendra Singh Kushwah - Senior ENT Surgeon",
      type: "website",
      locale: "en_IN",
    },
    twitter: {
      card: "summary_large_image",
      title: "ENT Conditions & Treatments | Delhi NCR",
      description:
        "Expert care for hearing, sinus, voice, and pediatric ENT conditions.",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default async function EarHearingPage() {
  // Metadata and Schema configuration
  const pageDetails = {
    title: "Ear & Hearing Conditions — Diagnosis & Treatment | Dr.(Prof.) Dhirendra Singh kushwah, New Delhi",
    description: "Suffering from hearing loss, ear infections, tinnitus, or vertigo? Dr.(Prof.) Dhirendra Singh kushwah, a leading otology specialist in New Delhi, offers advanced ear care for children and adults. Book a consultation today.",
    slug: "/conditions/ear-hearing"
  };

  const schemaData = {
    "@context": "https://schema.org",
    "@type": ["MedicalCondition", "Physician", "FAQPage"],
    "name": "Ear & Hearing Conditions",
    "description": "Expert diagnosis and treatment for ear and hearing conditions by Dr.(Prof.) Dhirendra Singh kushwah, senior ENT and otology specialist in New Delhi.",
    "physician": {
      "@type": "Physician",
      "name": "Dr.(Prof.) Dhirendra Singh kushwah",
      "image": "https://www.drdhirendrasinghkushwah.com/images/dherendra_patient.webp",
      "medicalSpecialty": "Otology",
      "description": "Senior ENT and otology specialist in New Delhi with over 25 years of experience. Over 700 cochlear and auditory brainstem implant recipients under his care."
    }
  };

  const faqItems = [
    { q: "What is the difference between an ENT doctor and an otologist?", a: "An ENT (Ear, Nose and Throat) specialist treats all three areas of the head and neck. An otologist is an ENT who has undergone additional specialised training exclusively in ear diseases, hearing, and balance — including microsurgery and cochlear implantation. Dr.(Prof.) Dhirendra Singh kushwah practises as both a senior ENT and an experienced otologist." },
    { q: "Can hearing loss be cured?", a: "Conductive hearing loss — caused by eardrum perforation, fluid, or ossicular damage — is often curable with surgery. Sensorineural hearing loss caused by cochlear damage is generally not reversible, but can be highly effectively managed with hearing aids or cochlear implants, restoring functional hearing." },
    { q: "Is tympanoplasty a major surgery?", a: "Tympanoplasty is performed under general or local anaesthesia and typically takes one to two hours. It is not considered a major surgery, but it is microsurgical — requiring great precision. Most patients are discharged the same day or after one night's observation, with full recovery in four to six weeks." },
    { q: "At what age can a child receive a cochlear implant?", a: "Cochlear implants can be placed in children as young as 12 months of age — and earlier in cases of bilateral profound hearing loss where medical urgency is established. The earlier the implant, the better the child's prospects for natural speech and language development." },
    { q: "Is stapedotomy safe? What are the risks?", a: "Stapedotomy is a highly refined procedure with excellent outcomes in experienced hands. In a small number of cases there is a risk of inner ear damage leading to sensorineural hearing loss - which is why it should only be performed by a specialist with significant experience. Dr.(Prof.) Dhirendra Singh kushwah has performed this procedure extensively with high success rates." },
    { q: "What causes sudden hearing loss in one ear?", a: "Sudden sensorineural hearing loss (SSNHL) can result from viral infection, vascular disruption to the cochlea, autoimmune conditions, or perilymph fistula. In many cases the exact cause is not found. It is a medical emergency — seek evaluation within 24-48 hours for the best chance of recovery." },
    { q: "How do I know if my child has a hearing problem?", a: "Signs in infants include not reacting to loud sounds, not turning toward voices, and not babbling by 6 months. In older children, watch for not responding when called, asking for things to be repeated, turning the TV up too loud, or falling behind in speech. Bring your child for a hearing evaluation without delay if you notice any of these signs." }
  ];

  // All conditions from the content
  const allConditions = [
    { title: "Chronic Ear Infections (Chronic Otitis Media)", desc: "Persistent or recurrent infection of the middle ear, often associated with a perforated eardrum and continuous ear discharge. Left untreated, it can lead to progressive hearing loss and mastoid bone damage." },
    { title: "Eardrum Perforation (Tympanic Membrane Perforation)", desc: "A hole or tear in the eardrum resulting from chronic infection, barotrauma, or injury. Tympanoplasty restores integrity and significantly improves hearing." },
    { title: "Cholesteatoma", desc: "Abnormal growth of skin cells within the middle ear that erodes ossicles and bone. Symptoms include foul-smelling discharge and progressive hearing loss." },
    { title: "Tinnitus (Ringing in the Ears)", desc: "Perception of sound — ringing, buzzing, hissing — without external source. A symptom, not a disease. Dr.(Prof.) Dhirendra Singh kushwah's structured evaluation pinpoints the underlying cause." },
    { title: "Otosclerosis", desc: "Abnormal bone growth around the stapes preventing vibration, causing progressive conductive hearing loss. Treated with precise Stapedotomy microsurgery." },
    { title: "Menière's Disease", desc: "Chronic inner ear condition with vertigo episodes, fluctuating hearing loss, tinnitus, and ear fullness. Managed with diet, medication, or intratympanic injections." },
    { title: "Sudden Sensorineural Hearing Loss (SSNHL)", desc: "Medical emergency — rapid, unexplained hearing loss within 72 hours. Requires urgent corticosteroids for best recovery chance." },
    { title: "Swimmer's Ear (Otitis Externa)", desc: "Infection of the outer ear canal triggered by water exposure, eczema, or trauma from cotton buds. Managed with ear cleaning and topical drops." },
    { title: "Earwax Buildup (Cerumen Impaction)", desc: "Excessive wax causing blocked hearing, earache, tinnitus, and dizziness. Dr.(Prof.) Dhirendra Singh kushwah performs safe microsuction to remove impacted wax." },
    { title: "Congenital Ear Conditions (Microtia, Atresia)", desc: "Structural abnormalities of outer/middle ear present at birth. Evaluated with BAHA, Bonebridge, or surgical reconstruction as part of a child-centred care pathway." }
  ];

  const surgeries = [
    { title: "Tympanoplasty", desc: "Repair of a perforated eardrum, with or without ossicular chain reconstruction." },
    { title: "Mastoidectomy", desc: "Surgical removal of diseased mastoid bone for cholesteatoma, chronic mastoiditis, and complications of chronic ear disease." },
    { title: "Ossiculoplasty", desc: "Reconstruction of tiny hearing bones (ossicles) using prosthetic implants or the patient's own tissue." },
    { title: "Stapedotomy", desc: "Microsurgical procedure for otosclerosis, creating an opening in the fixed stapes and placing a prosthesis to restore sound transmission." },
    { title: "Cochlear Implantation", desc: "Surgical placement of an electronic device that directly stimulates the auditory nerve, restoring meaningful hearing." },
    { title: "Intratympanic Injections", desc: "Targeted injection of steroids or gentamicin for sudden hearing loss, Menière's disease, and refractory tinnitus." }
  ];

  const hearingTests = [
    { label: "PTA", title: "Pure Tone Audiogram", desc: "Identifies the degree and type of hearing loss across all frequencies." },
    { label: "Speech", title: "Speech Audiogram", desc: "Measures how clearly a person can hear and understand spoken words — reflecting real-world functional hearing ability." },
    { label: "Tympan", title: "Tympanometry", desc: "Checks mobility of the eardrum and detects middle ear fluid, Eustachian tube dysfunction, or ossicular problems." },
    { label: "ABR", title: "Auditory Brainstem Response", desc: "Records brain's electrical response to sound — used for infants, newborns, and uncooperative patients." },
    { label: "ASSR", title: "Auditory Steady-State Response", desc: "Provides frequency-specific thresholds essential for planning cochlear implant candidacy in young children." },
    { label: "OAE", title: "Otoacoustic Emissions", desc: "Tests outer hair cell function in the cochlea — a quick, objective, and non-invasive screening tool." },
    { label: "Newborn", title: "Newborn Hearing Screening", desc: "OAE and ABR-based screening to detect hearing loss at birth before the critical language development window closes." }
  ];

  const warningSigns = [
    "Hearing loss in one or both ears — sudden or gradual",
    "Persistent ear discharge, especially if foul-smelling",
    "A ringing, buzzing, or hissing sound in the ear",
    "Recurring ear infections, especially in children",
    "Earache or feeling of pressure or fullness",
    "Dizziness, spinning sensations, or balance problems",
    "Blockage or muffled hearing that does not resolve on its own",
    "Facial weakness or numbness alongside ear symptoms"
  ];

  return (
    <div className="bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
      />

      {/* HERO SECTION */}
      <section className="relative bg-slate-900 py-20 px-4 md:px-8 overflow-hidden">
        <div className="max-w-7xl mx-auto relative z-10">
          <div className="flex flex-col gap-6">
            <span className="text-teal-400 font-bold uppercase tracking-[0.2em] text-xs">
              Otology & Ear Health — New Delhi
            </span>
            <h1 className="text-4xl md:text-6xl font-bold text-white leading-tight max-w-5xl">
              Ear & Hearing Conditions — <br />
              <span className="text-teal-400">Expert Diagnosis and Treatment in New Delhi</span>
            </h1>
            <p className="text-gray-300 text-lg max-w-3xl leading-relaxed">
              Ear problems are among the most common health concerns affecting people of all ages — yet they are also among the most under-treated. Whether you are dealing with recurring ear infections, unexplained hearing loss, a persistent ringing sound, or a sensation of spinning, the root cause almost always lies in the delicate structures of the ear and its connected systems.
            </p>
            <p className="text-slate-200 text-base max-w-3xl leading-relaxed font-normal">
              Dr.(Prof.) Dhirendra Singh kushwah is a senior ENT and otology specialist based in New Delhi with over 25 years of clinical and surgical experience. He diagnoses and treats the full range of ear and hearing conditions in children, adults, and the elderly — from simple infections to complex cochlear implant surgeries — using advanced, minimally invasive techniques designed for lasting relief.
            </p>
            <div className="flex flex-wrap gap-4 mt-4">
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-white text-sm">
                <Award size={16} className="text-teal-400" /> 25+ Years Experience
              </div>
              <div className="flex items-center gap-2 bg-white/5 border border-white/10 px-4 py-2 rounded-full text-white text-sm">
                <Headphones size={16} className="text-teal-400" /> 700+ Cochlear Implants
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* EMERGENCY ALERT - Sudden Sensorineural Hearing Loss */}
      <section className="py-8 px-4 md:px-8 bg-red-50 border-b border-red-100">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-6">
          <div className="bg-red-600 p-3 rounded-2xl text-white animate-pulse">
            <ShieldAlert size={28} />
          </div>
          <div>
            <h2 className="text-xl font-bold text-red-900">Sudden Sensorineural Hearing Loss (SSNHL)</h2>
            <p className="text-red-700 text-sm">
              <strong>Medical emergency:</strong> Sudden sensorineural hearing loss is a medical emergency — a rapid, unexplained loss of hearing, typically in one ear, that occurs within 72 hours. It requires urgent assessment and treatment, as delay significantly worsens prognosis. If you or someone you know experiences sudden hearing loss, especially accompanied by tinnitus or dizziness, contact Dr.(Prof.) Dhirendra Singh kushwah's clinic immediately. Early treatment with corticosteroids (oral or intratympanic) offers the best chance of recovery.
            </p>
          </div>
          <a href="tel:+919311449825" className="md:ml-auto bg-white-600 text-white px-6 py-3 rounded-full font-bold hover:bg-red-700 transition-all text-sm whitespace-nowrap">
            Contact Clinic Immediately
          </a>
        </div>
      </section>

      {/* OTOLOGY EXPLAINER */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
            <div className="flex flex-col gap-6">
              <h2 className="text-3xl font-bold text-slate-900">What Is Otology? Understanding the Science of Ear Health</h2>
              <div className="w-16 h-1 bg-teal-600 rounded" />
              <p className="text-slate-600 leading-relaxed">
                Otology is the branch of medicine dedicated to the anatomy, function, and diseases of the ear. An otologist — also called an ear specialist or otology surgeon — is trained to manage conditions affecting the outer ear, middle ear, inner ear, hearing nerve, and the balance system.
              </p>
              <p className="text-slate-600 leading-relaxed">
                Unlike a general ENT doctor, an otology specialist has advanced training in microsurgery of the ear, cochlear implantation, and neuro-otology. This depth of expertise is essential when dealing with conditions that affect hearing, balance, and quality of life at a fundamental level.
              </p>
            </div>
            <div className="bg-slate-50 p-8 rounded-[40px] border border-slate-100">
              <div className="space-y-4">
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center flex-shrink-0 mt-1">1</div>
                  <div>
                    <p className="text-slate-700 font-medium">Advanced training in microsurgery of the ear</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center flex-shrink-0 mt-1">2</div>
                  <div>
                    <p className="text-slate-700 font-medium">Specialized in Cochlear Implantation</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center flex-shrink-0 mt-1">3</div>
                  <div>
                    <p className="text-slate-700 font-medium">Expertise in Neuro-otology & Balance Disorders</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CONDITIONS TREATED SECTION - All 10 conditions */}
      <section className="py-20 px-4 md:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 mb-4">Ear & Hearing Conditions Treated by Dr.(Prof.) Dhirendra Singh kushwah</h2>
            <p className="text-slate-500 max-w-2xl mx-auto">Expert care for simple infections to complex surgical needs across all age groups — children, adults, and the elderly.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {allConditions.map((item, i) => (
              <div key={i} className="bg-white p-8 rounded-3xl border border-slate-100 shadow-sm hover:shadow-md transition-all group">
                <h3 className="text-xl font-bold text-slate-800 mb-4 group-hover:text-teal-600 transition-colors">{item.title}</h3>
                <p className="text-slate-600 text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>

          {/* HEARING LOSS TYPES - Expanded */}
          <div className="mt-12 bg-slate-900 rounded-[40px] p-8 md:p-12 text-white">
            <h3 className="text-2xl font-bold mb-8 text-teal-400">Hearing Loss — Conductive, Sensorineural, and Mixed</h3>
            <p className="text-slate-300 mb-6">Hearing loss is classified into three types based on where in the auditory pathway the problem lies:</p>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white/5 p-6 rounded-2xl">
                <h4 className="font-bold text-lg mb-2 text-teal-300">Conductive Hearing Loss</h4>
                <p className="text-slate-400 text-sm leading-relaxed">Occurs when sound cannot travel efficiently from the outer ear to the inner ear — commonly caused by earwax blockage, fluid in the middle ear, eardrum perforation, or ossicular chain disruption. It is often treatable with surgery or medical management.</p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl">
                <h4 className="font-bold text-lg mb-2 text-teal-300">Sensorineural Hearing Loss</h4>
                <p className="text-slate-400 text-sm leading-relaxed">Results from damage to the hair cells of the cochlea or the auditory nerve — caused by ageing (presbycusis), prolonged noise exposure, viral infections, ototoxic medications, or genetic factors. Mild to moderate cases are managed with hearing aids; severe to profound cases may require a cochlear implant.</p>
              </div>
              <div className="bg-white/5 p-6 rounded-2xl">
                <h4 className="font-bold text-lg mb-2 text-teal-300">Mixed Hearing Loss</h4>
                <p className="text-slate-400 text-sm leading-relaxed">Involves both conductive and sensorineural components and requires a combined treatment approach.</p>
              </div>
            </div>
            <p className="mt-6 text-xs text-slate-500 italic">A full audiological evaluation — including Pure Tone Audiogram (PTA), Speech Audiogram, and Tympanometry — is performed at the clinic to classify the type and degree of hearing loss before any treatment is recommended.</p>
          </div>
        </div>
      </section>

      {/* WARNING SIGNS SECTION - Full list */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="order-2 lg:order-1">
            <h2 className="text-3xl font-bold text-slate-900 mb-4">Warning Signs — When to See an Ear Specialist</h2>
            <p className="text-slate-600 mb-6">Do not ignore ear symptoms. Seek expert evaluation if you or your child experiences any of the following:</p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {warningSigns.map((sign, i) => (
                <div key={i} className="flex items-center gap-3 p-3 bg-slate-50 rounded-2xl border border-slate-100">
                  <AlertTriangle size={16} className="text-teal-500 flex-shrink-0" />
                  <p className="text-sm font-medium text-slate-700">{sign}</p>
                </div>
              ))}
            </div>
            <p className="mt-6 text-teal-600 font-semibold italic">Early diagnosis almost always leads to better outcomes and fewer complications.</p>
          </div>
          <div className="order-1 lg:order-2">
            <DoctorImage
              src="images/dherendra_patient.webp"
              alt="Dr.(Prof.) Dhirendra Singh kushwah examining a patient"
              className="rounded-[40px] shadow-2xl"
            />
          </div>
        </div>
      </section>

      {/* SURGERY LIST - Full descriptions */}
      <section className="py-20 px-4 md:px-8 bg-slate-900 text-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl font-bold mb-6 text-center">Ear Surgeries Performed by Dr.(Prof.) Dhirendra Singh kushwah</h2>
          <p className="text-slate-400 text-center mb-12 max-w-2xl mx-auto">Dr.(Prof.) Dhirendra Singh kushwah is an experienced ear surgeon performing a wide range of microsurgical and reconstructive procedures:</p>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {surgeries.map((surg, i) => (
              <div key={i} className="flex gap-6 p-6 bg-white/5 rounded-3xl border border-white/10 hover:bg-white/10 transition-all">
                <ChevronRight className="text-teal-400 mt-1 flex-shrink-0" />
                <div>
                  <h3 className="text-xl font-bold mb-2">{surg.title}</h3>
                  <p className="text-slate-400 text-sm leading-relaxed">{surg.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* AUDIOLOGICAL EVALUATION GRID - Full descriptions */}
      <section className="py-20 px-4 md:px-8 bg-slate-50">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl font-bold text-slate-900">Hearing Tests and Audiological Evaluation</h2>
            <p className="text-slate-500 mt-4 max-w-2xl mx-auto">Before any treatment is recommended, every patient undergoes a structured hearing assessment. The following tests are available at the clinic:</p>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {hearingTests.map((test, i) => (
              <div key={i} className="bg-white p-6 rounded-3xl border border-slate-100 flex flex-col items-start text-left hover:shadow-md transition-all">
                <span className="text-xs font-black text-teal-600 bg-teal-50 px-3 py-1 rounded-full mb-4 uppercase tracking-wider">{test.label}</span>
                <h4 className="font-bold text-slate-800 mb-2">{test.title}</h4>
                <p className="text-slate-500 text-xs leading-relaxed">{test.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* WHY CHOOSE DR. kushwah - Full background info */}
      <section className="py-20 px-4 md:px-8 bg-white">
        <div className="max-w-7xl mx-auto bg-teal-900 rounded-[48px] p-8 md:p-20 text-white flex flex-col md:flex-row gap-12 items-center">
          <div className="w-full md:w-1/3 text-center">
            <div className="aspect-square bg-teal-800 rounded-3xl flex items-center justify-center border-4 border-teal-700 shadow-inner">
              <div className="text-center">
                <span className="text-6xl font-bold">700+</span>
                <p className="text-sm mt-2 text-teal-300">Cochlear & Auditory<br />Brainstem Implants</p>
              </div>
            </div>
            <p className="text-center mt-4 font-bold text-teal-400 uppercase tracking-widest text-xs">One of the highest programme volumes in India</p>
          </div>
          <div className="flex-1">
            <h2 className="text-3xl font-bold mb-6">Why Patients Choose Dr.(Prof.) Dhirendra Singh kushwah for Ear Treatment</h2>
            <div className="w-12 h-1 bg-teal-400 mb-8 rounded" />
            <p className="text-teal-50 leading-relaxed mb-4">
              Dr.(Prof.) Dhirendra Singh kushwah completed his MBBS from Jiwaji University, Gwalior (1999) and his MS in ENT from Rani Durgawati University, Jabalpur (2005). He has been practising and operating in New Delhi for over two decades and is recognised as one of India's most trusted ear surgeons.
            </p>
            <p className="text-teal-50 leading-relaxed mb-4">
              Patients choose Dr.(Prof.) Dhirendra Singh kushwah for ear and hearing treatment because of his precision surgical technique, transparent communication, and genuine commitment to every patient's recovery — whether they are a newborn undergoing hearing screening or an adult seeking cochlear implantation after years of profound hearing loss.
            </p>
            <p className="text-teal-50 leading-relaxed">
              He is available in English and Hindi, personally reachable at all hours, and operates from two conveniently located clinics in New Delhi.
            </p>
            <div className="mt-6 flex gap-3 flex-wrap">
              <div className="bg-white/10 px-4 py-2 rounded-full text-sm">Over 700 cochlear implants</div>
              <div className="bg-white/10 px-4 py-2 rounded-full text-sm">25+ years experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <FaqAccordion faqItems={faqItems} />

      {/* CONTACT CTA SECTION - Full clinic details */}
      <section className="py-20 px-4 md:px-8 bg-slate-50 border-t border-slate-200">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-5xl font-bold text-slate-900 mb-6">Book an Appointment with Dr.(Prof.) Dhirendra Singh kushwah</h2>
            <p className="text-slate-600 max-w-2xl mx-auto">If you are experiencing any ear or hearing concern — however mild it may seem — early expert assessment leads to better outcomes. Dr.(Prof.) Dhirendra Singh kushwah and his team are available six days a week at two New Delhi locations.</p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {/* Direct Contact */}
            <div className="space-y-6">
              <div className="bg-white p-8 rounded-3xl border border-slate-100 flex items-center gap-6 shadow-sm">
                <div className="bg-teal-100 text-teal-600 p-4 rounded-2xl"><Phone size={24} /></div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Call or WhatsApp</p>
                  <a href="tel:+919311449825" className="text-xl font-bold text-slate-800">+91-9311449825</a>
                </div>
              </div>
              <div className="bg-white p-8 rounded-3xl border border-slate-100 flex items-center gap-6 shadow-sm">
                <div className="bg-teal-100 text-teal-600 p-4 rounded-2xl"><Mail size={24} /></div>
                <div>
                  <p className="text-xs text-slate-400 font-bold uppercase">Email</p>
                  <a href="mailto:drdhirendrasinghent@gmail.com" className="text-lg font-bold text-slate-800">drdhirendrasinghent@gmail.com</a>
                </div>
              </div>
            </div>

            {/* Clinics */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 mb-4 text-teal-600"><MapPin size={18} /> <h4 className="font-bold text-slate-800">CR Park Clinic</h4></div>
                <p className="text-sm text-slate-600 leading-relaxed">J-1981, Near Market No. 1, Below ICICI Bank, Bipin Chandra Pal Marg, CR Park, New Delhi – 110019</p>
              </div>
              <div className="bg-white p-6 rounded-3xl border border-slate-100 shadow-sm">
                <div className="flex items-center gap-2 mb-4 text-teal-600"><MapPin size={18} /> <h4 className="font-bold text-slate-800">Arjun Nagar Clinic</h4></div>
                <p className="text-sm text-slate-600 leading-relaxed">19-C, Arjun Nagar, Safdarjung Enclave, New Delhi – 110029</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}