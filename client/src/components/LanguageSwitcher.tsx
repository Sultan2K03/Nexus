import { useEffect, useRef, useState } from "react";
import { Globe, ChevronDown, Check } from "lucide-react";

/**
 * Free Google Translate widget integration.
 * Loads the Google Translate Element script once, hides the default banner,
 * and exposes a styled language picker that drives the hidden <select>.
 */

const LANGUAGES: { code: string; label: string; flag: string }[] = [
  { code: "en", label: "English", flag: "🇺🇸" },
  { code: "es", label: "Español", flag: "🇪🇸" },
  { code: "fr", label: "Français", flag: "🇫🇷" },
  { code: "de", label: "Deutsch", flag: "🇩🇪" },
  { code: "zh-CN", label: "中文", flag: "🇨🇳" },
  { code: "ja", label: "日本語", flag: "🇯🇵" },
  { code: "ko", label: "한국어", flag: "🇰🇷" },
  { code: "ar", label: "العربية", flag: "🇸🇦" },
  { code: "hi", label: "हिन्दी", flag: "🇮🇳" },
  { code: "pt", label: "Português", flag: "🇧🇷" },
  { code: "ru", label: "Русский", flag: "🇷🇺" },
  { code: "it", label: "Italiano", flag: "🇮🇹" },
  { code: "nl", label: "Nederlands", flag: "🇳🇱" },
  { code: "tr", label: "Türkçe", flag: "🇹🇷" },
];

declare global {
  interface Window {
    google?: any;
    googleTranslateElementInit?: () => void;
  }
}

function readCookieLang(): string {
  if (typeof document === "undefined") return "en";
  const m = document.cookie.match(/googtrans=\/[^/]+\/([^;]+)/);
  return m?.[1] ?? "en";
}

function setLangCookie(code: string) {
  // Cookie has to be set on root + host for Google Translate to apply.
  const value = code === "en" ? "/en/en" : `/en/${code}`;
  const host = window.location.hostname;
  const cookies = [
    `googtrans=${value};path=/`,
    `googtrans=${value};path=/;domain=${host}`,
    `googtrans=${value};path=/;domain=.${host}`,
  ];
  cookies.forEach((c) => (document.cookie = c));
}

export function LanguageSwitcher({ compact = false }: { compact?: boolean }) {
  const [open, setOpen] = useState(false);
  const [current, setCurrent] = useState("en");
  const ref = useRef<HTMLDivElement>(null);

  // Load Google Translate widget once
  useEffect(() => {
    if (typeof window === "undefined") return;
    setCurrent(readCookieLang());

    if (document.getElementById("google-translate-script")) return;

    window.googleTranslateElementInit = () => {
      try {
        new window.google.translate.TranslateElement(
          {
            pageLanguage: "en",
            includedLanguages: LANGUAGES.map((l) => l.code).join(","),
            autoDisplay: false,
            layout:
              window.google.translate.TranslateElement.InlineLayout.SIMPLE,
          },
          "google_translate_element_hidden"
        );
      } catch {
        // ignore
      }
    };

    const script = document.createElement("script");
    script.id = "google-translate-script";
    script.src =
      "//translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    script.async = true;
    document.body.appendChild(script);
  }, []);

  // Close on outside click
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("mousedown", onClick);
    return () => document.removeEventListener("mousedown", onClick);
  }, []);

  const change = (code: string) => {
    setCurrent(code);
    setOpen(false);
    setLangCookie(code);
    // Reload so Google Translate re-applies cleanly.
    setTimeout(() => window.location.reload(), 60);
  };

  const active = LANGUAGES.find((l) => l.code === current) ?? LANGUAGES[0];

  return (
    <>
      {/* Hidden Google widget mount point */}
      <div id="google_translate_element_hidden" className="hidden" />

      <div ref={ref} className="relative notranslate" translate="no">
        <button
          onClick={() => setOpen((v) => !v)}
          className={`inline-flex items-center gap-2 rounded-full border border-border bg-card/60 backdrop-blur hover:border-primary/60 transition ${
            compact ? "px-3 py-2" : "px-3.5 py-2.5"
          }`}
          aria-label="Select language"
        >
          <Globe size={13} className="text-primary" />
          <span className="text-[0.65rem] font-bold tracking-[0.2em] uppercase">
            {active.flag} {compact ? active.code.toUpperCase() : active.label}
          </span>
          <ChevronDown
            size={12}
            className={`text-muted-foreground transition-transform ${
              open ? "rotate-180" : ""
            }`}
          />
        </button>

        {open && (
          <div className="absolute right-0 mt-2 w-56 max-h-80 overflow-y-auto rounded-xl border border-border bg-background/95 backdrop-blur-xl shadow-elegant z-[200] py-2 animate-fade-in-up">
            {LANGUAGES.map((l) => (
              <button
                key={l.code}
                onClick={() => change(l.code)}
                className="w-full flex items-center justify-between gap-3 px-4 py-2.5 text-left text-xs font-semibold hover:bg-card transition"
              >
                <span className="flex items-center gap-3">
                  <span className="text-base leading-none">{l.flag}</span>
                  <span>{l.label}</span>
                </span>
                {current === l.code && (
                  <Check size={13} className="text-primary" />
                )}
              </button>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
