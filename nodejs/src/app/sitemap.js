import { getAllBlogs, isThinPost } from "@/lib/blog";

export default async function sitemap() {
  const baseUrl = "https://www.drdhirendrasinghkushwah.com";

  // Core Static Pages
  const coreRoutes = [
    { url: `${baseUrl}`, priority: 1.0, changeFrequency: "daily" },
    { url: `${baseUrl}/about/drdhirendrasinghkushwah`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${baseUrl}/facilities`, priority: 0.8, changeFrequency: "monthly" },
    { url: `${baseUrl}/contact`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${baseUrl}/our-branches`, priority: 0.9, changeFrequency: "weekly" },
    { url: `${baseUrl}/featuredblog`, priority: 0.8, changeFrequency: "daily" },
    { url: `${baseUrl}/gallery`, priority: 0.85, changeFrequency: "weekly" },
    { url: `${baseUrl}/patients-outside-delhi`, priority: 0.9, changeFrequency: "monthly" },
    { url: `${baseUrl}/faq`, priority: 0.8, changeFrequency: "weekly" },
  ];

  // 5 Hospital & Clinic Locations
  const locationRoutes = [
    "/location",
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
    "/conditions/voice-disorders",
    "/conditions/tinnitus",
    "/conditions/snoring-sleep-apnea",
    "/conditions/ear-wax-removal",
    "/conditions/adenoids",
    "/conditions/nasal-polyps",
    "/conditions/nosebleed",
    "/conditions/thyroid-neck-lump",
    "/conditions/loss-of-smell",
    "/conditions/facial-paralysis",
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
      // Thin posts are noindex (see blog/[slug]/page.js), so skip them here.
      blogRoutes = blogs.filter((b) => !isThinPost(b)).map((b) => ({
        url: `${baseUrl}/blog/${b.slug}`,
        priority: 0.85,
        changeFrequency: "weekly",
        lastModified: b.updated_at ? new Date(b.updated_at) : undefined,
      }));
    }
  } catch (err) {
    console.error("Error generating blog sitemaps:", err);
  }

  // Templated /[location]/[problem] pages are noindex (see buildMetadata
  // in lib/seo-utils), so they are left out of the sitemap.

  const allUrls = [
    ...coreRoutes,
    ...locationRoutes,
    ...conditionRoutes,
    ...specialityRoutes,
    ...surgeryRoutes,
    ...blogRoutes,
  ];

  return allUrls.map((entry) => ({
    url: entry.url,
    // Only sent when the real date is known; a fake "today" makes Google ignore it
    ...(entry.lastModified && { lastModified: entry.lastModified }),
    changeFrequency: entry.changeFrequency,
    priority: entry.priority,
  }));
}
