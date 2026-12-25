import Link from "next/link";
import { FaqAccordion } from "@/components/ui/custom";
import AsideAppointmentForm from "@/components/ui/AsideAppointmentForm";
import ClinicalBreadcrumbs from "@/components/ui/ClinicalBreadcrumbs";
import { CLINICS } from "./clinics";
import styles from "./ConditionGuide.module.css";

// Shared layout for the condition pages. Each page passes its own content.
// Copy must follow the NMC advertising rules: never call the doctor "best" or
// "top", and never promise a cure or a painless procedure.
const SITE = "https://www.drdhirendrasinghkushwah.com";
const PHONE = "tel:+919311449825";
const WHATSAPP = "https://wa.me/919311449825";

export function conditionMetadata({ path, title, description }) {
  const url = `${SITE}${path}`;
  return {
    title,
    description,
    robots: "index, follow",
    alternates: { canonical: url },
    openGraph: {
      title,
      description,
      url,
      type: "article",
      images: [{ url: `${SITE}/images/gallery/11.webp` }],
    },
  };
}

function Cards({ items }) {
  return (
    <ul className={styles.grid}>
      {items.map(([title, text]) => (
        <li key={title} className={styles.card}>
          <h3>{title}</h3>
          <p>{text}</p>
        </li>
      ))}
    </ul>
  );
}

export default function ConditionGuide({ content }) {
  const { path, name, condition, h1, lead, sections, warning, local, india, faqs, related } = content;
  const url = `${SITE}${path}`;

  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        url,
        name: h1,
        description: content.description,
        inLanguage: "en-IN",
        ...(condition && { about: { "@type": "MedicalCondition", ...condition } }),
        publisher: { "@id": `${SITE}/#physician` },
      },
      {
        "@type": "FAQPage",
        "@id": `${url}#faq`,
        mainEntity: faqs.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };

  return (
    <article className={styles.page}>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <header className={styles.hero}>
        <div className={styles.wrap}>
          <ClinicalBreadcrumbs
            items={[
              { label: "Home", href: "/" },
              ...(condition ? [{ label: "Conditions", href: "/conditions" }] : []),
              { label: name, href: path },
            ]}
          />
          <h1>{h1}</h1>
          {lead.map((text) => (
            <p key={text} className={styles.lead}>{text}</p>
          ))}
          <div className={styles.actions}>
            <a className={styles.primary} href={PHONE}>Call +91-9311449825</a>
            <a className={styles.secondary} href={WHATSAPP} target="_blank" rel="noopener noreferrer">WhatsApp us</a>
          </div>
        </div>
      </header>

      {sections.map(({ heading, intro, cards, list, outro }, index) => (
        <section key={heading} className={`${styles.section} ${index % 2 ? styles.tint : ""}`}>
          <div className={styles.wrap}>
            <h2>{heading}</h2>
            {intro && <p className={styles.intro}>{intro}</p>}
            {cards && <Cards items={cards} />}
            {list && (
              <ul className={styles.list}>
                {list.map((item) => <li key={item}>{item}</li>)}
              </ul>
            )}
            {outro && <p className={styles.intro}>{outro}</p>}
          </div>
        </section>
      ))}

      <section className={styles.section}>
        <div className={styles.wrap}>
          <div className={styles.warning}>
            <h2>{warning.heading}</h2>
            <p className={styles.intro}>{warning.intro}</p>
            <ul className={styles.list}>
              {warning.list.map((item) => <li key={item}>{item}</li>)}
            </ul>
          </div>
        </div>
      </section>

      <section className={`${styles.section} ${styles.tint}`} id="clinics">
        <div className={styles.wrap}>
          <h2>{local.heading}</h2>
          <p className={styles.intro}>{local.intro}</p>
          <ul className={styles.grid}>
            {CLINICS.map((clinic) => (
              <li key={clinic.key} className={styles.card}>
                <h3>{local.label || name} in {clinic.name}</h3>
                <p>{local[clinic.key]}</p>
                <p className={styles.meta}>{clinic.address}</p>
                <p className={styles.meta}><strong>OPD:</strong> {clinic.hours}</p>
                <p><Link className={styles.link} href={clinic.href}>ENT clinic in {clinic.name}</Link></p>
              </li>
            ))}
          </ul>
          <p className={styles.intro}>
            Dr. Kushwah also sees patients by appointment in{" "}
            <Link className={styles.link} href="/location/palwal">Palwal, Haryana</Link> and{" "}
            <Link className={styles.link} href="/location/dhampur">Dhampur, Uttar Pradesh</Link>.
          </p>
        </div>
      </section>

      <section className={styles.section} id="book">
        <div className={`${styles.wrap} ${styles.booking}`}>
          <div>
            <h2>{india.heading}</h2>
            {india.text.map((text) => (
              <p key={text} className={styles.intro}>{text}</p>
            ))}
            {condition && (
              <p className={styles.intro}>
                <Link className={styles.link} href="/patients-outside-delhi">How care works for patients outside Delhi</Link>
              </p>
            )}
            <p className={styles.intro}>
              Dr. (Prof.) Dhirendra Singh Kushwah holds an MBBS and MS (ENT), has more than 25 years of
              experience and is registered with the Delhi Medical Council.{" "}
              <Link className={styles.link} href="/about/drdhirendrasinghkushwah">See full qualifications</Link>
            </p>
          </div>
          <AsideAppointmentForm />
        </div>
      </section>

      <FaqAccordion faqItems={faqs} />

      <section className={`${styles.section} ${styles.tint}`}>
        <div className={styles.wrap}>
          <h2>Related ENT topics</h2>
          <ul className={styles.related}>
            {related.map(([label, href]) => (
              <li key={href}><Link href={href}>{label}</Link></li>
            ))}
          </ul>
          <p className={styles.note}>
            This page gives general information and does not replace an examination by a doctor.
          </p>
        </div>
      </section>
    </article>
  );
}
