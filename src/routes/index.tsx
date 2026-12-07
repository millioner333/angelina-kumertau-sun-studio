import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState, type FormEvent } from "react";
import photo from "@/assets/angelina_tan.png.asset.json";
import { checkCaptcha, newCaptcha, type Captcha } from "@/lib/captcha";
import { HERO_VIDEO } from "@/lib/media";
import { sendBooking } from "@/lib/booking.functions";
import { useServerFn } from "@tanstack/react-start";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { LegalLinks } from "@/components/privacy-controls";
import { BOOKING_CONSENT_VERSION, bookingSchema } from "@/lib/booking-consent";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "ANGELINA — студия моментального загара в Кумертау" },
      { name: "description", content: "Ровный бронзовый загар за 15 минут без солнца и солярия. Студия ANGELINA, Кумертау." },
      { property: "og:title", content: "ANGELINA — моментальный загар, Кумертау" },
      { property: "og:description", content: "Ровный бронзовый загар за 15 минут без солнца и солярия." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Lang = "ru" | "en";
const T = {
  ru: {
    nav: ["Услуги", "Как это работает", "Цены", "Запись"],
    tag: "Студия моментального загара · Кумертау",
    h1a: "Сияние", h1b: "без солнца",
    lead: "Ровный бронзовый загар за 15 минут. Без ультрафиолета, без пятен — только ваша идеальная кожа.",
    cta: "Записаться", more: "Узнать больше",
    stats: [["15", "минут процедура"], ["7–10", "дней держится"], ["0", "ультрафиолета"]],
    servTitle: "Наши услуги",
    services: [
      ["Моментальный загар", "Мягкое нанесение лосьона аэрографом — естественный оттенок под ваш тип кожи."],
      ["Загар к событию", "Свадьба, фотосессия, отпуск — подберём интенсивность к вашему дню."],
      ["Подготовка кожи", "Деликатный скраб и увлажнение, чтобы загар лёг идеально ровно."],
    ],
    howTitle: "Как это работает",
    steps: [["Подготовка", "Пилинг за сутки, чистая кожа без кремов."], ["Нанесение", "15 минут в студии, быстрое высыхание."], ["Проявление", "Через 6–8 часов — глубокий бронзовый тон."]],
    priceTitle: "Цены",
    prices: [["Всё тело", "1 500 ₽"], ["Лицо и зона декольте", "700 ₽"], ["Загар + скраб", "2 000 ₽"], ["Абонемент 3 сеанса", "3 900 ₽"]],
    priceNote: "Цены ориентировочные — уточняйте при записи.",
    formTitle: "Запись", formLead: "Оставьте заявку — мы перезвоним и подберём удобное время.",
    name: "Ваше имя", phone: "Телефон", captcha: "Подтвердите, что вы не робот:", send: "Отправить заявку",
    errCaptcha: "Неверный ответ, попробуйте ещё раз", errFields: "Заполните имя и телефон",
    ok: "Спасибо! Мы скоро свяжемся с вами.",
    city: "г. Кумертау, ул. Карла Маркса, 29, этаж 5, студия 16", errSend: "Не удалось отправить. Позвоните нам, пожалуйста.", sending: "Отправляем…",
    privacy: "Политика конфиденциальности",
    consent: "Даю самозанятому Кожарову Артёму Игоревичу (ИНН 026206690993) согласие на обработку моего имени и телефона для обратного звонка и записи на процедуру ANGELINA, включая передачу заявки оператору через Telegram.",
    withdrawal: "Отозвать согласие или запросить удаление данных можно, написав оператору на millionaire333kai@gmail.com; порядок указан в политике.",
    errConsent: "Для отправки заявки необходимо согласие на обработку данных.",
  },
  en: {
    nav: ["Services", "How it works", "Prices", "Book"],
    tag: "Instant tanning studio · Kumertau",
    h1a: "Glow", h1b: "without the sun",
    lead: "An even bronze tan in 15 minutes. No UV, no streaks — just your flawless skin.",
    cta: "Book now", more: "Learn more",
    stats: [["15", "minute session"], ["7–10", "days of glow"], ["0", "UV exposure"]],
    servTitle: "Our services",
    services: [
      ["Instant tan", "Gentle airbrush application — a natural shade matched to your skin."],
      ["Event tan", "Wedding, photoshoot, vacation — the right depth for your day."],
      ["Skin prep", "Delicate scrub and hydration for a perfectly even result."],
    ],
    howTitle: "How it works",
    steps: [["Prepare", "Exfoliate a day before, clean skin without creams."], ["Apply", "15 minutes in studio, dries quickly."], ["Develop", "In 6–8 hours — a deep bronze tone."]],
    priceTitle: "Prices",
    prices: [["Full body", "1,500 ₽"], ["Face & décolleté", "700 ₽"], ["Tan + scrub", "2,000 ₽"], ["3-session pass", "3,900 ₽"]],
    priceNote: "Prices are indicative — please confirm when booking.",
    formTitle: "Book", formLead: "Leave a request — we'll call you back to find a time.",
    name: "Your name", phone: "Phone", captcha: "Confirm you're human:", send: "Send request",
    errCaptcha: "Wrong answer, please try again", errFields: "Please enter your name and phone",
    ok: "Thank you! We'll be in touch soon.",
    city: "Kumertau, Karl Marx St. 29, 5th floor, studio 16", errSend: "Could not send. Please give us a call.", sending: "Sending…",
    privacy: "Privacy policy",
    consent: "I consent to self-employed Kozharov Artem Igorevich (INN 026206690993) processing my name and phone number to call me back and book an ANGELINA session, including sending the request to the operator via Telegram.",
    withdrawal: "You can withdraw consent or request deletion by writing to the operator at millionaire333kai@gmail.com; the procedure is described in the policy.",
    errConsent: "Consent to data processing is required to send a booking request.",
  },
} as const;

const ids = ["services", "how", "prices", "book"];

function Index() {
  const [lang, setLang] = useState<Lang>("ru");
  const t = T[lang];
  useEffect(() => { document.documentElement.lang = lang; }, [lang]);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <header className="fixed inset-x-0 top-0 z-50 border-b bg-background/60 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <a href="#top" className="font-display text-2xl tracking-[0.3em] text-gold-gradient">ANGELINA</a>
          <nav className="hidden gap-8 text-sm text-muted-foreground md:flex">
            {t.nav.map((n, i) => <a key={n} href={`#${ids[i]}`} className="transition-colors hover:text-primary">{n}</a>)}
          </nav>
          <div className="flex rounded-full border p-1 text-xs">
            {(["ru", "en"] as const).map((l) => (
              <button key={l} onClick={() => setLang(l)} aria-label={l === "ru" ? "Русский" : "English"}
                className={`rounded-full px-3 py-1 uppercase transition-all ${lang === l ? "bg-gold-gradient text-primary-foreground" : "text-muted-foreground"}`}>{l}</button>
            ))}
          </div>
        </div>
      </header>

      <section id="top" className="relative flex min-h-[100svh] items-end">
        <video src={HERO_VIDEO || undefined} poster={photo.url} preload="auto" autoPlay muted loop playsInline
          className="absolute inset-0 h-full w-full object-cover object-center" />
        <div className="absolute inset-0 bg-hero-fade" />
        {Array.from({ length: 14 }).map((_, i) => (
          <span key={i} className="animate-float absolute size-1 rounded-full bg-gold"
            style={{ left: `${(i * 37) % 100}%`, top: `${30 + ((i * 23) % 60)}%`, animationDelay: `${i * 0.5}s` }} />
        ))}
        <div className="relative mx-auto w-full max-w-6xl px-5 pb-20 pt-32" key={lang}>
          <p className="reveal mb-6 text-xs uppercase tracking-[0.35em] text-primary">{t.tag}</p>
          <h1 className="reveal font-display text-6xl font-light leading-[0.9] sm:text-8xl md:text-9xl" style={{ animationDelay: ".15s" }}>
            {t.h1a}<br /><em className="text-gold-gradient">{t.h1b}</em>
          </h1>
          <p className="reveal mt-8 max-w-md text-muted-foreground" style={{ animationDelay: ".3s" }}>{t.lead}</p>
          <div className="reveal mt-10 flex flex-wrap gap-4" style={{ animationDelay: ".45s" }}>
            <a href="#book" className="bg-gold-gradient shadow-glow rounded-full px-8 py-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-105">{t.cta}</a>
            <a href="#services" className="rounded-full border px-8 py-4 text-sm uppercase tracking-widest transition-colors hover:border-primary hover:text-primary">{t.more}</a>
          </div>
        </div>
      </section>

      <section className="border-y">
        <div className="mx-auto grid max-w-6xl grid-cols-3 divide-x px-5">
          {t.stats.map(([n, l]) => (
            <div key={l} className="py-10 text-center">
              <div className="font-display text-4xl text-gold-gradient sm:text-6xl">{n}</div>
              <div className="mt-2 text-[11px] uppercase tracking-widest text-muted-foreground sm:text-xs">{l}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="services" className="mx-auto max-w-6xl px-5 py-24">
        <h2 className="font-display text-5xl font-light sm:text-6xl">{t.servTitle}</h2>
        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {t.services.map(([h, p], i) => (
            <div key={h} className="group rounded-lg border bg-card p-8 transition-all hover:-translate-y-1 hover:border-primary hover:shadow-glow">
              <div className="font-display text-5xl text-primary/40">0{i + 1}</div>
              <h3 className="mt-6 font-display text-2xl">{h}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{p}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="how" className="relative">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-24 md:grid-cols-2">
          <div className="relative">
            <img src={photo.url} alt="ANGELINA" loading="lazy" className="aspect-[4/5] w-full rounded-lg object-cover shadow-glow" />
            <div className="absolute -bottom-5 -right-3 rounded-full bg-gold-gradient px-6 py-3 font-display text-lg italic text-primary-foreground">ANGELINA</div>
          </div>
          <div>
            <h2 className="font-display text-5xl font-light sm:text-6xl">{t.howTitle}</h2>
            <ol className="mt-10 space-y-8">
              {t.steps.map(([h, p], i) => (
                <li key={h} className="flex gap-6">
                  <span className="flex size-12 shrink-0 items-center justify-center rounded-full border border-primary font-display text-xl text-primary">{i + 1}</span>
                  <div><h3 className="font-display text-2xl">{h}</h3><p className="mt-1 text-sm text-muted-foreground">{p}</p></div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      <section id="prices" className="mx-auto max-w-3xl px-5 py-24">
        <h2 className="text-center font-display text-5xl font-light sm:text-6xl">{t.priceTitle}</h2>
        <ul className="mt-12">
          {t.prices.map(([n, p]) => (
            <li key={n} className="flex items-baseline gap-4 border-b py-5">
              <span className="font-display text-xl sm:text-2xl">{n}</span>
              <span className="flex-1 border-b border-dotted border-primary/30" />
              <span className="font-display text-2xl text-primary">{p}</span>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-center text-xs text-muted-foreground">{t.priceNote}</p>
      </section>

      <BookForm t={t} lang={lang} />

      <footer className="border-t py-12 text-center">
        <div className="font-display text-3xl tracking-[0.3em] text-gold-gradient">ANGELINA</div>
        <p className="mt-3 text-sm text-muted-foreground">{t.city}</p>
        <div className="mt-6"><LegalLinks lang={lang} /></div>
        <p className="mt-2 text-xs text-muted-foreground/60">© {new Date().getFullYear()} ANGELINA</p>
      </footer>
    </div>
  );
}

function BookForm({ t, lang }: { t: (typeof T)[Lang]; lang: Lang }) {
  const sendBookingFn = useServerFn(sendBooking);
  const [consent, setConsent] = useState(false);
  const [busy, setBusy] = useState(false);
  const [cap, setCap] = useState<Captcha>({ a: 3, b: 4 });
  const [ans, setAns] = useState("");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [err, setErr] = useState("");
  const [done, setDone] = useState(false);
  useEffect(() => setCap(newCaptcha()), []);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    if (!consent) return setErr(t.errConsent);
    if (!name.trim() || !phone.trim()) return setErr(t.errFields);
    if (!checkCaptcha(cap, ans)) { setErr(t.errCaptcha); setCap(newCaptcha()); setAns(""); return; }
    setErr(""); setBusy(true);
    try {
      const data = bookingSchema.parse({ name, phone, lang, consent, consentVersion: BOOKING_CONSENT_VERSION });
      await sendBookingFn({ data }); setDone(true); setName(""); setPhone(""); setAns(""); setConsent(false);
    }
    catch { setErr(t.errSend); }
    finally { setBusy(false); }
  };
  const input = "w-full rounded-md border bg-background/50 px-4 py-3 outline-none transition-colors focus:border-primary";

  return (
    <section id="book" className="px-5 py-24">
      <div className="mx-auto max-w-xl rounded-xl border bg-card p-8 shadow-glow sm:p-12">
        <h2 className="font-display text-5xl font-light">{t.formTitle}</h2>
        <p className="mt-3 text-sm text-muted-foreground">{t.formLead}</p>
        {done ? (
          <p className="reveal mt-10 font-display text-3xl italic text-gold-gradient">{t.ok}</p>
        ) : (
          <form onSubmit={submit} className="mt-8 space-y-4">
            <input className={input} placeholder={t.name} value={name} onChange={(e) => setName(e.target.value)} maxLength={80} />
            <input className={input} type="tel" placeholder={t.phone} value={phone} onChange={(e) => setPhone(e.target.value)} maxLength={20} />
            <div className="flex items-center gap-3 rounded-md border border-dashed p-4">
              <span className="flex-1 text-sm text-muted-foreground">{t.captcha} <b className="font-display text-xl text-primary">{cap.a} + {cap.b} = ?</b></span>
              <input aria-label="captcha" inputMode="numeric" className="w-16 rounded-md border bg-background/50 px-2 py-2 text-center outline-none focus:border-primary" value={ans} onChange={(e) => setAns(e.target.value)} maxLength={2} />
            </div>
            <div className="flex items-start gap-3">
              <Checkbox id="booking-consent" checked={consent} onCheckedChange={value => setConsent(value === true)} disabled={busy} className="mt-1" />
              <label htmlFor="booking-consent" className="text-xs leading-relaxed text-muted-foreground">{t.consent}</label>
            </div>
            {err && <p role="alert" className="text-sm text-destructive">{err}</p>}
            <Button type="submit" disabled={busy} className="h-auto w-full whitespace-normal rounded-full bg-gold-gradient py-4 text-sm font-semibold uppercase tracking-widest text-primary-foreground">{busy ? t.sending : t.send}</Button>
          </form>
        )}
        <p className="mt-5 text-xs leading-relaxed text-muted-foreground"><Link to="/privacy" className="text-primary underline underline-offset-4">{t.privacy}</Link><br />{t.withdrawal}</p>
      </div>
    </section>
  );
}
