import en from "../messages/en.json";
import zhCN from "../messages/zh-CN.json";
import fil from "../messages/fil.json";
import ne from "../messages/ne.json";
import hi from "../messages/hi.json";
import es from "../messages/es.json";
import type { Locale } from "./locales";

const dictionaries = { en, "zh-CN": zhCN, fil, ne, hi, es };

export function messagesFor(locale: Locale) {
  return {
    ...en,
    ...dictionaries[locale],
    navigation: { ...en.navigation, ...dictionaries[locale].navigation },
    careers: { ...en.careers, ...dictionaries[locale].careers },
  };
}
