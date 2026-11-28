// Localization system setup (i18n-js + expo-localization)
//
// 🤖 AI CRITICAL INSTRUCTIONS - READ CAREFULLY:
// 1. The app's language is the language of the user's request (the APP LANGUAGE line of the prompt).
//    Never pick a language from these examples.
// 2. Create ONLY the needed language file, named by its real code (e.g. 'es.ts' for a Spanish request)
// 3. Import the language file BELOW this comment
// 4. Register it in I18n constructor
// 5. Set defaultLocale to match the language
//
// ✅ CORRECT EXAMPLE (xx = the real code of the request's language: en, es, de, pt, ...):
//   import xx from './xx';
//   const i18n = new I18n({ xx });
//   i18n.defaultLocale = 'xx';
//
// ❌ WRONG: Do NOT create files like 'languageCode.ts' or 'xx.ts' - use actual codes (en, es, de)

import { I18n } from 'i18n-js';
import * as Localization from 'expo-localization';
import { useState } from 'react';

// 🤖 AI: ADD YOUR LANGUAGE IMPORT HERE
// e.g. import es from './es';  (the request's language)

// 🤖 AI: REGISTER YOUR LANGUAGE HERE
const i18n = new I18n({
  // e.g. es  (the request's language)
});

// Set locale from device settings with safe fallback
const deviceLocale = Localization.locale || Localization.getLocales?.()?.[0]?.languageCode || 'en';
i18n.locale = deviceLocale.split('-')[0]; // Extract language code (en-US → en)
i18n.enableFallback = true;
i18n.defaultLocale = 'en'; // 🤖 AI: Change this to match user's primary language

// Export i18n instance
export default i18n;

/**
 * Uppercase in the language the text is written in, not the phone's language. textTransform:
 * 'uppercase' and a bare toUpperCase() follow the phone: on a Turkish phone an English "Bill amount"
 * became "BİLL AMOUNT". Use upper(t('...')) or type the capitals in the text.
 */
export const textLocale = (): string =>
  ((i18n as any).translations?.[i18n.locale] ? i18n.locale : i18n.defaultLocale) || 'en';
export const upper = (text: string): string => String(text ?? '').toLocaleUpperCase(textLocale());

// React hook for translation with automatic re-rendering on language change
// ⚠️ CRITICAL: This hook uses React state to trigger component re-renders when language changes
export const useTranslation = () => {
  const [locale, setLocaleState] = useState(i18n.locale);

  const setLocale = (newLocale: string) => {
    i18n.locale = newLocale;
    setLocaleState(newLocale); // Trigger re-render by updating state
  };

  return {
    t: (key: string) => i18n.t(key),
    locale,
    setLocale,
  };
};
