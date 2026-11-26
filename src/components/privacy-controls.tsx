import { Link } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { needsAnswer, onConsentChange, readChoice, saveChoices, type Choice, type Purpose } from "@/lib/consent";

const purposes: Purpose[] = ["analytics", "advertising"];
const OPEN_EVENT = "open-cookie-settings";
const copy = {
  ru: {
    policy: "Политика конфиденциальности", settings: "Настройки cookies", title: "Ваш выбор конфиденциальности",
    lead: "Мы считаем посещения, не определяя вашу личность. Если вы согласитесь, также будем учитывать клики.",
    accept: "Принять", reject: "Отказать", save: "Сохранить выбор", close: "Закрыть",
    necessary: "Технические", always: "Всегда включены", necessaryNote: "Необходимы для работы сайта и сохранения вашего выбора; предоставляются Lovable и сайтом ANGELINA.",
    analytics: "Аналитические · Lovable", analyticsNote: "Измерение кликов и поведения на сайте.",
    marketing: "Маркетинговые", marketingNote: "Рекламные сервисы не подключены; категория сейчас не используется.",
    gpc: "Сигнал конфиденциальности вашего браузера запрещает необязательное отслеживание.",
  },
  en: {
    policy: "Privacy policy", settings: "Cookie settings", title: "Your privacy choices",
    lead: "We count visits without identifying you. If you accept, we also measure clicks.",
    accept: "Accept", reject: "Reject", save: "Save choices", close: "Close",
    necessary: "Necessary", always: "Always on", necessaryNote: "Required to operate the site and remember your choices; provided by Lovable and ANGELINA.",
    analytics: "Analytics · Lovable", analyticsNote: "Measuring clicks and behaviour on the site.",
    marketing: "Marketing", marketingNote: "No advertising services are connected; this category is not currently used.",
    gpc: "Your browser's privacy signal blocks optional tracking.",
  },
};

export function LegalLinks({ lang }: { lang: "ru" | "en" }) {
  return <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs">
    <Link to="/privacy" className="text-muted-foreground underline underline-offset-4 hover:text-primary">{copy[lang].policy}</Link>
    <Button variant="link" size="sm" className="h-auto p-0 text-xs text-muted-foreground" onClick={() => window.dispatchEvent(new Event(OPEN_EVENT))}>{copy[lang].settings}</Button>
  </div>;
}

export function PrivacyControls() {
  const [lang, setLang] = useState<"ru" | "en">("ru");
  const [open, setOpen] = useState(false);
  const [settings, setSettings] = useState(false);
  const [analytics, setAnalytics] = useState(false);
  const [marketing, setMarketing] = useState(false);
  const [gpc, setGpc] = useState(false);
  const panel = useRef<HTMLElement>(null);
  const t = copy[lang];
  useEffect(() => {
    let active = true;
    const sync = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setMarketing(readChoice("advertising") === "granted");
      setGpc((navigator as Navigator & { globalPrivacyControl?: boolean }).globalPrivacyControl === true);
      void needsAnswer(purposes).then(value => { if (active) setOpen(value); });
    };
    const openSettings = () => {
      setAnalytics(readChoice("analytics") === "granted");
      setMarketing(readChoice("advertising") === "granted");
      setSettings(true); setOpen(true);
    };
    const syncLang = () => setLang(document.documentElement.lang === "en" ? "en" : "ru");
    sync(); syncLang();
    const observer = new MutationObserver(syncLang);
    observer.observe(document.documentElement, { attributes: true, attributeFilter: ["lang"] });
    const unsubscribe = onConsentChange(sync);
    window.addEventListener(OPEN_EVENT, openSettings);
    return () => { active = false; unsubscribe(); observer.disconnect(); window.removeEventListener(OPEN_EVENT, openSettings); };
  }, []);
  useEffect(() => { if (open) panel.current?.focus({ preventScroll: true }); }, [open, settings]);
  const save = (a: boolean, m: boolean) => {
    const choice = (value: boolean): Choice => value && !gpc ? "granted" : "denied";
    saveChoices({ analytics: choice(a), advertising: choice(m) });
    setOpen(false); setSettings(false);
  };
  if (!open) return null;
  return <section ref={panel} tabIndex={-1} role="region" aria-label={t.title} className="fixed inset-x-3 bottom-3 z-[100] mx-auto max-h-[85svh] max-w-2xl overflow-y-auto rounded-lg border border-primary/40 bg-card p-5 shadow-glow outline-none sm:p-6">
    <div className="flex items-start justify-between gap-3">
      <h2 className="font-display text-2xl">{t.title}</h2>
      {settings && <Button variant="ghost" size="sm" onClick={() => { setSettings(false); setOpen(false); }}>{t.close}</Button>}
    </div>
    <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{t.lead}</p>
    <Link to="/privacy" className="mt-2 inline-block text-xs text-primary underline">{t.policy}</Link>
    {settings && <div className="mt-5 divide-y">
      <div className="py-3"><div className="flex flex-wrap justify-between gap-2 text-sm"><span>{t.necessary}</span><span className="text-primary">{t.always}</span></div><p className="mt-1 text-xs text-muted-foreground">{t.necessaryNote}</p></div>
      <div className="py-3"><div className="flex items-center justify-between gap-3"><label htmlFor="analytics-choice" className="text-sm">{t.analytics}</label><Switch id="analytics-choice" checked={analytics && !gpc} onCheckedChange={setAnalytics} disabled={gpc} /></div><p className="mt-1 text-xs text-muted-foreground">{t.analyticsNote}</p></div>
      <div className="py-3"><div className="flex items-center justify-between gap-3"><label htmlFor="marketing-choice" className="text-sm">{t.marketing}</label><Switch id="marketing-choice" checked={marketing && !gpc} onCheckedChange={setMarketing} disabled={gpc} /></div><p className="mt-1 text-xs text-muted-foreground">{t.marketingNote}</p></div>
      {gpc && <p className="py-3 text-xs text-primary">{t.gpc}</p>}
      <Button className="mt-4 w-full" onClick={() => save(analytics, marketing)}>{t.save}</Button>
    </div>}
    {!settings && <><div className="mt-5 grid grid-cols-2 gap-3"><Button variant="outline" onClick={() => save(true, true)}>{t.accept}</Button><Button variant="outline" onClick={() => save(false, false)}>{t.reject}</Button></div><Button variant="link" className="mt-2 h-auto px-0" onClick={() => setSettings(true)}>{t.settings}</Button></>}
  </section>;
}