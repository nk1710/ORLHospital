// Menu words that Google Translate gets wrong. It takes "Conditions" for "terms and conditions"
// ("शर्तें" in Hindi) and leaves "Nose" and "Children" in English on the Hindi menu.
// The words follow lib/translator.js, whose full list is not imported because it would add about
// 15 KB to every page.
export const MENU_WORDS = {
  hi: {
    "Conditions": "बीमारियां",
    "Conditions We Treat": "इलाज की जाने वाली बीमारियां",
    "View All Conditions →": "सभी बीमारियां देखें →",
    "Nose": "नाक",
    "Children": "बच्चे",
  },
  gu: {
    "Conditions": "રોગો",
    "Conditions We Treat": "સારવાર યોગ્ય રોગો",
    "View All Conditions →": "બધા રોગો જુઓ →",
  },
  ur: {
    "Conditions": "بیماریاں",
    "Conditions We Treat": "قابل علاج امراض",
    "View All Conditions →": "تمام بیماریاں دیکھیں ←",
  },
  ar: {
    "Conditions": "الحالات المرضية",
    "Conditions We Treat": "الحالات التي نعالجها",
    "View All Conditions →": "عرض جميع الحالات المرضية ←",
  },
  bn: {
    "Conditions": "রোগের বিবরণ",
    "Conditions We Treat": "যেসব রোগের চিকিৎসা করি",
    "View All Conditions →": "সব রোগ দেখুন →",
  },
  pa: {
    "Conditions": "ਬਿਮਾਰੀਆਂ",
    "Conditions We Treat": "ਇਲਾਜ ਯੋਗ ਬਿਮਾਰੀਆਂ",
    "View All Conditions →": "ਸਾਰੀਆਂ ਬਿਮਾਰੀਆਂ ਵੇਖੋ →",
  },
  mr: {
    "Conditions": "आजार व लक्षणे",
    "Conditions We Treat": "उपचार केले जाणारे आजार",
    "View All Conditions →": "सर्व आजार पहा →",
  },
  ru: {
    "Conditions": "Заболевания",
    "Conditions We Treat": "Заболевания, которые мы лечим",
    "View All Conditions →": "Все заболевания →",
  },
  sw: {
    "Conditions": "Magonjwa",
    "Conditions We Treat": "Magonjwa Tunayotibu",
    "View All Conditions →": "Angalia Magonjwa Yote →",
  },
  fr: {
    "Conditions": "Affections",
    "Conditions We Treat": "Pathologies Traitées",
    "View All Conditions →": "Voir toutes les affections →",
  },
  fa: {
    "Conditions": "بیماری‌ها",
    "Conditions We Treat": "بیماری‌های قابل درمان",
    "View All Conditions →": "مشاهده همه بیماری‌ها ←",
  },
  ne: {
    "Conditions": "रोग तथा समस्याहरू",
    "Conditions We Treat": "उपचार गरिने रोगहरू",
    "View All Conditions →": "सबै रोगहरू हेर्नुहोस् →",
  },
};
