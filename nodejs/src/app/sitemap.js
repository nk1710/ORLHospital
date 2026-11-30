import { getAllBlogs } from "@/lib/blog";
import { getAllValidPaths } from "@/lib/seo-utils";

export default async function sitemap() {
  const baseUrl = "https://www.drdhirendrasinghkushwah.com";
  const now = new Date();

  // Core Static Pages
  const coreRoutes = [
    { url: `${baseUrl}`, priority: 1.0, changeFrequency: "daily" },
    { url: `${baseUrl}/about/drdhirendrasinghkushwah`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${baseUrl}/facilities`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${baseUrl}/contact`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${baseUrl}/our-branches`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${baseUrl}/featuredblog`, priority: 0.8, changeFrequency: "daily" },
    { url: `${baseUrl}/gallery`, priority: 0.85, changeFrequency: "weekly" },
    { url: `${baseUrl}/faq`, priority: 0.8, changeFrequency: "weekly" },
  ];

  // 5 Hospital & Clinic Locations
  const locationRoutes = [
    "/location/jasola",
    "/location/cr-park",
    "/location/arjun-nagar",
    "/location/palwal",
    "/location/dhampur",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    priority: 0.95,
    changeFrequency: "weekly",
  }));

  // Conditions We Treat
  const conditionRoutes = [
    "/conditions",
    "/conditions/ear-hearing",
    "/conditions/nose-sinus",
    "/conditions/voice-throat-disorders-treatment-delhi",
    "/conditions/vertigo",
    "/conditions/paediatric-ent",
    "/conditions/sinusitis",
    "/conditions/hearingloss",
    "/conditions/tonsillitis",
    "/conditions/allergies",
    "/conditions/ear-infections",
    "/conditions/nasal-blockage",
    "/conditions/we-care",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    priority: 0.85,
    changeFrequency: "monthly",
  }));

  // Surgical Specialties & Procedures
  const specialityRoutes = [
    "/specialities",
    "/specialities/otology",
    "/specialities/tympanoplasty-surgery",
    "/specialities/ossiculoplasty-surgery",
    "/specialities/mastoidectomy",
    "/specialities/tonsillectomy-surgery",
    "/specialities/stapedotomy-surgery",
    "/specialities/cochlear-hearing-implants",
    "/specialities/skull-base-surgery",
    "/specialities/septoplasty",
    "/specialities/pediatric-ent",
    "/specialities/head-neck-surgery",
    "/specialities/laryngology",
    "/specialities/neuro-otology",
    "/specialities/nose-sinus-rhinology",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    priority: 0.9,
    changeFrequency: "weekly",
  }));

  // Dedicated Surgery Cost & Package Hubs
  const surgeryRoutes = [
    "/surgery",
    "/surgery/tympanoplasty-cost-delhi",
    "/surgery/sinus-fess-cost-delhi",
    "/surgery/packless-septoplasty-cost-delhi",
    "/surgery/coblation-tonsillectomy-cost-delhi",
    "/surgery/cochlear-implant-cost-india",
  ].map((path) => ({
    url: `${baseUrl}${path}`,
    priority: 0.95,
    changeFrequency: "weekly",
  }));

  // Dynamic Blog Articles
  let blogRoutes = [];
  try {
    const blogs = await getAllBlogs();
    if (blogs && blogs.length > 0) {
      blogRoutes = blogs.map((b) => ({
        url: `${baseUrl}/blog/${b.slug}`,
        priority: 0.85,
        changeFrequency: "weekly",
        lastModified: b.updated_at ? new Date(b.updated_at) : now,
      }));
    }
  } catch (err) {
    console.error("Error generating blog sitemaps:", err);
  }

  const programmaticRoutes = getAllValidPaths()
    .filter((p) => !p.intent)
    .map(({ location, problem }) => ({
      url: `${baseUrl}/${location}/${problem}`,
      priority: 0.8,
      changeFrequency: "weekly",
    }));

  const allUrls = [
    ...coreRoutes,
    ...locationRoutes,
    ...conditionRoutes,
    ...specialityRoutes,
    ...surgeryRoutes,
    ...programmaticRoutes,
    ...blogRoutes,
  ];

  return allUrls.map((entry) => ({
    url: entry.url,
    lastModified: entry.lastModified || now,
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
