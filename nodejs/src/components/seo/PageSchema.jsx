const BASE = "https://www.drdhirendrasinghkushwah.com";

// Structured data for pages that had none. `faqs` must be the same questions
// that are visible on the page; both { question, answer } and { q, a } work.
export default function PageSchema({ path, name, type = "MedicalWebPage", condition, parent, faqs = [] }) {
  const url = `${BASE}${path}`;
  const crumbs = [{ name: "Home", item: `${BASE}/` }];
  if (parent) crumbs.push({ name: parent.name, item: `${BASE}${parent.path}` });
  crumbs.push({ name, item: url });

  const graph = [
    {
      "@type": type,
      "@id": `${url}#webpage`,
      url,
      name,
      inLanguage: "en-IN",
      ...(condition && { about: { "@type": "MedicalCondition", name: condition } }),
      publisher: {
        "@type": "Physician",
        "@id": `${BASE}/#physician`,
        name: "Dr. (Prof.) Dhirendra Singh Kushwah",
        url: `${BASE}/`,
        telephone: "+91-9311449825",
        medicalSpecialty: "Otolaryngology",
      },
    },
    {
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map((crumb, i) => ({ "@type": "ListItem", position: i + 1, ...crumb })),
    },
  ];

  if (faqs.length > 0) {
    graph.push({
      "@type": "FAQPage",
      mainEntity: faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question || faq.q,
        acceptedAnswer: { "@type": "Answer", text: faq.answer || faq.a },
      })),
    });
  }

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@graph": graph }) }}
    />
  );
}
