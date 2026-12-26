"use client";

import { useSyncExternalStore } from "react";
import { MENU_WORDS } from "@/lib/menuWords";
import { getActiveLanguage } from "@/lib/translator";

// Choosing a language reloads the page, so there is no change to listen for.
const noChanges = () => () => {};

// Shows our own word where Google Translate picks a wrong one (see lib/menuWords.js).
// In English, and for text that is not in that list, it shows the text and Google translates it.
// The language is read while rendering, not in an effect: when a link opens a new page, Google
// would otherwise translate the English word before ours replaces it.
export default function MenuWord({ text }) {
  const language = useSyncExternalStore(noChanges, getActiveLanguage, () => "en");
  const own = MENU_WORDS[language]?.[text];

  return <span className={own ? "notranslate" : undefined}>{own ?? text}</span>;
}
