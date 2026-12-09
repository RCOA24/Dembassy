"use client";

import { useEffect, useId, useRef, useState } from "react";
import { localeNames, locales, type Locale } from "../lib/locales";
import styles from "./language-selector.module.css";

type Props = {
  locale: Locale;
  onSelect: (locale: Locale) => void;
  labels: { language: string };
};

function LanguageFlag({ locale }: { locale: Locale }) {
  return (
    <svg className={styles.flag} viewBox="0 0 30 20" aria-hidden="true" focusable="false">
      {locale === "en" && <><path fill="#012169" d="M0 0h30v20H0z" /><path stroke="#fff" strokeWidth="4" d="M0 0l30 20M30 0L0 20" /><path stroke="#c8102e" strokeWidth="1.5" d="M0 0l30 20M30 0L0 20" /><path stroke="#fff" strokeWidth="6" d="M15 0v20M0 10h30" /><path stroke="#c8102e" strokeWidth="3" d="M15 0v20M0 10h30" /></>}
      {locale === "zh-CN" && <><path fill="#de2910" d="M0 0h30v20H0z" /><g fill="#ffde00"><path d="m5 2 1.1 3.3h3.5L6.8 7.4l1.1 3.3L5 8.6l-2.9 2.1 1.1-3.3L.4 5.3h3.5z" /><path id="small-star" d="m11 1.6.35.7h.8l-.6.5.2.8-.75-.45-.7.45.2-.8-.6-.5h.8z" /><use href="#small-star" x="2" y="2" /><use href="#small-star" x="2" y="4.5" /><use href="#small-star" y="6.5" /></g></>}
      {locale === "fil" && <><path fill="#0038a8" d="M0 0h30v10H0z" /><path fill="#ce1126" d="M0 10h30v10H0z" /><path fill="#fff" d="M0 0v20l16-10z" /><circle cx="5" cy="10" r="2.2" fill="#fcd116" /><g fill="#fcd116"><circle cx="2" cy="2.5" r=".8" /><circle cx="2" cy="17.5" r=".8" /><circle cx="12.5" cy="10" r=".8" /></g></>}
      {locale === "ne" && <><path fill="#003893" d="M5 0 25 10H15l10 10H5z" /><path fill="#dc143c" d="M7 2.7 20 9H11l10.5 9H7z" /><path fill="#fff" d="M9 6.6a2.4 2.4 0 0 0 4.8 0 2 2 0 0 1-4.8 0M11.4 12l.6 1.3 1.4-.3-.8 1.2 1 1-1.4-.1-.8 1.3-.5-1.3-1.5.1 1-1-.8-1.2 1.4.3z" /></>}
      {locale === "hi" && <><path fill="#ff9933" d="M0 0h30v6.7H0z" /><path fill="#fff" d="M0 6.7h30v6.6H0z" /><path fill="#138808" d="M0 13.3h30V20H0z" /><circle cx="15" cy="10" r="2.7" fill="none" stroke="#000080" strokeWidth=".7" /><path stroke="#000080" strokeWidth=".35" d="M15 7.3v5.4m-2.7-2.7h5.4m-4.6-1.9 3.8 3.8m0-3.8-3.8 3.8" /></>}
      {locale === "es" && <><path fill="#aa151b" d="M0 0h30v20H0z" /><path fill="#f1bf00" d="M0 5h30v10H0z" /><path fill="#aa151b" stroke="#fff" strokeWidth=".4" d="M8 7h3v4.8l-1.5 1-1.5-1z" /><path fill="#f1bf00" d="M9.1 7.5h.8v3h-.8z" /></>}
      {locale === "th" && <><path fill="#a51931" d="M0 0h30v20H0z" /><path fill="#fff" d="M0 3h30v14H0z" /><path fill="#2d2a4a" d="M0 6h30v8H0z" /></>}
      {locale === "si" && <><path fill="#ffbe29" d="M0 0h30v20H0z" /><path fill="#00534e" d="M2 2h3v16H2z" /><path fill="#f58220" d="M5 2h3v16H5z" /><path fill="#8d153a" d="M9 2h19v16H9z" /><path fill="#ffbe29" d="M17 5l2 2 3 1-2 2 1 2-2 3-1-2-3 1 1-3-2-2 2-1z" /></>}
      {locale === "it" && <><path fill="#009246" d="M0 0h10v20H0z" /><path fill="#fff" d="M10 0h10v20H10z" /><path fill="#ce2b37" d="M20 0h10v20H20z" /></>}
      {locale === "de" && <><path d="M0 0h30v7H0z" /><path fill="#d00" d="M0 7h30v6H0z" /><path fill="#ffce00" d="M0 13h30v7H0z" /></>}
      {locale === "fr" && <><path fill="#002395" d="M0 0h10v20H0z" /><path fill="#fff" d="M10 0h10v20H10z" /><path fill="#ed2939" d="M20 0h10v20H20z" /></>}
    </svg>
  );
}

/** The parent is responsible for navigating only to routes that exist. */
export function LanguageSelector({ locale, onSelect, labels }: Props) {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const selectedRef = useRef<HTMLButtonElement>(null);
  const panelId = useId();

  useEffect(() => {
    if (!open) return;
    selectedRef.current?.focus();
    function onPointerDown(event: PointerEvent) {
      if (!rootRef.current?.contains(event.target as Node)) setOpen(false);
    }
    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpen(false);
        triggerRef.current?.focus();
      }
    }
    document.addEventListener("pointerdown", onPointerDown);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("pointerdown", onPointerDown);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [open]);

  return (
    <div className={styles.selector} ref={rootRef}>
      <button
        type="button"
        className={styles.trigger}
        ref={triggerRef}
        aria-label={`${labels.language}: ${localeNames[locale]}`}
        aria-expanded={open}
        aria-controls={panelId}
        onClick={() => setOpen(!open)}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true"><circle cx="12" cy="12" r="9" /><ellipse cx="12" cy="12" rx="4" ry="9" /><path d="M3 12h18M5 7h14M5 17h14" /></svg>
        <span>{localeNames[locale]}</span>
        <svg className={styles.chevron} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true"><path d="m6 9 6 6 6-6" /></svg>
      </button>
      {open && (
        <div className={styles.panel} id={panelId}>
          <div className={styles.options} aria-label={labels.language}>
            {locales.map((item) => (
              <button key={item} ref={item === locale ? selectedRef : undefined} type="button" className={styles.option} aria-current={item === locale ? "true" : undefined} onClick={() => { setOpen(false); onSelect(item); }}>
                <span className={styles.optionLabel}><LanguageFlag locale={item} /><span lang={item}>{localeNames[item]}</span></span>
                {item === locale && <span className={styles.check} aria-hidden="true">✓</span>}
              </button>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
