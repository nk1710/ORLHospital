import Link from "next/link";
import AsideAppointmentForm from "@/components/ui/AsideAppointmentForm";
import styles from "./ConditionGuide.module.css";
import { CONSULT_TOPICS } from "./consultTopics";
import { CLINICS } from "./clinics";

// Local, Delhi and all-India contact block for condition, speciality and cost
// pages. The "best ..." wording is only ever a patient question: NMC rules do
// not allow calling the doctor "best" or "top".
export default function ConsultSection({ topic, withForm = false }) {
  const { service, question, answer, remote } = CONSULT_TOPICS[topic];

  return (
    <div className={styles.page} id="consult">
      {question && (
        <section className={styles.section}>
          <div className={styles.wrap}>
            <h2>{question}</h2>
            <p className={styles.intro}>{answer}</p>
            <p className={styles.intro}>
              There is no official ranking of doctors. Dr. Dhirendra Singh Kushwah holds an MBBS and MS (ENT),
              has more than 25 years of experience and is registered with the Delhi Medical Council.{" "}
              <Link className={styles.link} href="/about/drdhirendrasinghkushwah">See full qualifications</Link>
            </p>
          </div>
        </section>
      )}

      <section className={`${styles.section} ${styles.tint}`}>
        <div className={styles.wrap}>
          <h2>{service} in Jasola, CR Park and Arjun Nagar, South Delhi</h2>
          <ul className={styles.grid}>
            {CLINICS.map((clinic) => (
              <li key={clinic.key} className={styles.card}>
                <h3>{clinic.name}</h3>
                <p className={styles.meta}>{clinic.address}</p>
                <p className={styles.meta}><strong>OPD:</strong> {clinic.hours}</p>
                <p><Link className={styles.link} href={clinic.href}>ENT clinic in {clinic.name}</Link></p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={styles.section}>
        <div className={`${styles.wrap} ${withForm ? styles.booking : ""}`}>
          <div>
            <h2>Coming from another city or state in India?</h2>
            <p className={styles.intro}>{remote}</p>
            <p className={styles.intro}>
              <Link className={styles.link} href="/patients-outside-delhi">How care works for patients outside Delhi</Link>
            </p>
            <div className={styles.actions}>
              <a className={styles.primary} href="tel:+919311449825">Call +91-9311449825</a>
              <a className={styles.secondary} href="https://wa.me/919311449825" target="_blank" rel="noopener noreferrer">
                WhatsApp us
              </a>
            </div>
          </div>
          {withForm && <AsideAppointmentForm />}
        </div>
      </section>
    </div>
  );
}
