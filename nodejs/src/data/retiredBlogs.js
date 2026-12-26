// Blog posts that were merged into the main page for the same topic, so two of
// our own pages do not compete in Google. src/proxy.js sends each old URL to
// the main page (301) and lib/blog.js leaves these posts out of blog lists.
// To bring a post back, delete its line here; the post itself is not deleted.
export const RETIRED_BLOGS = {
  // Short posts (under 200 words)
  "packless-septoplasty-painless-nasal-septum-correction": "/specialities/septoplasty",
  "tympanoplasty-and-eardrum-repair-techniques": "/specialities/tympanoplasty-surgery",
  "chronic-sinusitis-and-fess-surgery-guide": "/conditions/sinusitis",
  "snoring-sleep-apnea-coblation-tonsillectomy": "/conditions/snoring-sleep-apnea",
  "pediatric-cochlear-implant-early-detection": "/specialities/cochlear-hearing-implants",
  "vertigo-dizziness-bppv-treatment-epley-maneuver": "/conditions/vertigo",
  "hoarseness-of-voice-and-vocal-cord-polyps": "/conditions/voice-disorders",
  // Posts targeting the same search as a main page
  "vertigo-dizziness-treatment-delhi": "/conditions/vertigo",
  "packless-septoplasty-delhi-deviated-septum-treatment": "/specialities/septoplasty",
  "tympanoplasty-surgery-in-delhi-procedure-recovery-2847": "/specialities/tympanoplasty-surgery",
  // Posts from the old site that Google still shows but returned 404
  "septoplasty-pain-free-pack-less-septoplasty": "/specialities/septoplasty",
  "the-importance-of-cochlear-implants": "/specialities/cochlear-hearing-implants",
  "cochlear-implant-surgery": "/specialities/cochlear-hearing-implants",
  "mastoidectomy-surgery-in-delhi-india": "/specialities/mastoidectomy",
  "nose-and-sinus-rhinology-surgery-in-delhi": "/specialities/nose-sinus-rhinology",
  "understanding-skull-base-surgery": "/specialities/skull-base-surgery",
};
