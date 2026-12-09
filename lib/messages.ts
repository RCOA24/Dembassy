import en from "../messages/en.json";
import zhCN from "../messages/zh-CN.json";
import fil from "../messages/fil.json";
import ne from "../messages/ne.json";
import hi from "../messages/hi.json";
import es from "../messages/es.json";
import th from "../messages/th.json";
import si from "../messages/si.json";
import it from "../messages/it.json";
import de from "../messages/de.json";
import fr from "../messages/fr.json";
import type { Locale } from "./locales";

const dictionaries = { en, "zh-CN": zhCN, fil, ne, hi, es, th, si, it, de, fr };

export function messagesFor(locale: Locale) {
  return {
    ...en,
    ...dictionaries[locale],
    navigation: { ...en.navigation, ...dictionaries[locale].navigation },
    careers: { ...en.careers, ...dictionaries[locale].careers },
  };
}
