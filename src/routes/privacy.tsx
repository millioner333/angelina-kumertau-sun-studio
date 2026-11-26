import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";

const PHONE_TEL = "+79279499177";
const PHONE_VIEW = "8 (927) 949-91-77";
const ADDRESS_RU = "г. Кумертау, ул. Карла Маркса, 29, этаж 5, студия 16";
const ADDRESS_EN = "Kumertau, Karl Marx St. 29, 5th floor, studio 16";

export const Route = createFileRoute("/privacy")({
  head: () => ({
    meta: [
      { title: "Политика конфиденциальности — ANGELINA, Кумертау" },
      {
        name: "description",
        content:
          "Как студия моментального загара ANGELINA в Кумертау обрабатывает данные: форма записи, статистика посещений, cookies.",
      },
      { property: "og:title", content: "Политика конфиденциальности — ANGELINA" },
      {
        property: "og:description",
        content: "Какие данные собирает сайт ANGELINA и как они используются.",
      },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/privacy" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/privacy" }],
  }),
  component: PrivacyPage,
});

type Lang = "ru" | "en";

const T = {
  ru: {
    back: "На главную",
    title: "Политика конфиденциальности",
    updated: "Дата актуальной редакции: 26 ноября 2026 г.",
    intro:
      "Страница описывает, какие данные собирает сайт студии моментального загара ANGELINA, зачем они нужны и кому передаются.",
    operatorTitle: "Оператор данных",
    operatorName: "ИП Кожаров Артём Игоревич",
    operatorStudio: "Студия моментального загара ANGELINA",
    addressLabel: "Адрес",
    phoneLabel: "Телефон",
    ogrnLabel: "ОГРНИП",
    emailLabel: "E-mail",
    pending: "не указан — будет добавлен после уточнения",
    dataTitle: "Какие данные мы собираем",
    dataItems: [
      [
        "Форма записи",
        "Имя и телефон, которые вы вводите, плюс язык сайта. Данные уходят оператору в мессенджер Telegram и не сохраняются в базе на сайте.",
      ],
      [
        "Защита формы (капча)",
        "Простой арифметический вопрос решается прямо в вашем браузере. Сторонние сервисы проверки не подключены, cookies для этого не нужны.",
      ],
      [
        "Шрифты Google",
        "При открытии страницы браузер загружает шрифты с серверов Google. Как и при любом запросе к сайту, Google получает IP-адрес устройства.",
      ],
    ],
    analyticsTitle: "Статистика посещений",
    analyticsLead:
      "На сайте работает статистика посещений от Lovable. Она использует cookies и ничего не сохраняет на устройстве посетителя, не хранит IP-адреса и не определяет, кто именно зашёл на сайт.",
    analyticsRecords: [
      "какие страницы открывают и откуда пришёл посетитель;",
      "страну, браузер, операционную систему и тип устройства (компьютер, телефон или планшет);",
      "сколько времени человек на странице, как быстро загружаются страницы и какие ошибки возникают;",
      "клики по кнопкам и ссылкам.",
    ],
    analyticsKept:
      "Подробные данные хранятся 90 дней, ежедневные сводки — один год. Эти данные собирает для нас Lovable; как Lovable обращается с ними — в политике Lovable.",
    analyticsBanner:
      "Cookie-баннера на сайте нет, поэтому перечисленное записывается для каждого посетителя.",
    purposeTitle: "Зачем мы это делаем",
    purposeText:
      "Чтобы перезвонить по заявке и записать вас на процедуру, а также чтобы понять, какие разделы сайта стоит улучшить.",
    sharingTitle: "Кому передаются данные",
    sharingItems: [
      ["Telegram", "доставляет заявку оператору студии."],
      ["Lovable", "собирает статистику посещений и ошибки сайта."],
      ["Google", "отдаёт файлы шрифтов."],
    ],
    sharingNote:
      "Данные не продаются и не передаются рекламным сетям. Оплата на сайте не принимается, платёжные данные не собираются.",
    storageTitle: "Сроки хранения",
    storageText:
      "Заявка остаётся в переписке оператора в Telegram, пока её не перестанут использовать; вы можете попросить удалить её раньше.",
    rightsTitle: "Ваши права",
    rightsText:
      "Вы можете попросить уточнить или удалить ваши данные. Напишите или позвоните оператору — способ связи указан выше.",
    changesTitle: "Изменения",
    changesText:
      "Новая редакция появляется на этой странице. Пока ОГРНИП и e-mail не указаны, они будут добавлены после уточнения.",
    contact: "Позвонить оператору",
    footerNote:
      "ОГРНИП и e-mail оператора пока не указаны — их добавят после уточнения.",
  },
  en: {
    back: "Home",
    title: "Privacy Policy",
    updated: "Current version dated: 26 November 2026.",
    intro:
      "This page explains what data the ANGELINA instant tanning studio website collects, why it is needed and who receives it.",
    operatorTitle: "Data controller",
    operatorName: "Individual entrepreneur Kozharov Artem Igorevich",
    operatorStudio: "ANGELINA instant tanning studio",
    addressLabel: "Address",
    phoneLabel: "Phone",
    ogrnLabel: "Registration number (OGRNIP)",
    emailLabel: "E-mail",
    pending: "not filled in yet — to be added once confirmed",
    dataTitle: "What data we collect",
    dataItems: [
      [
        "Booking form",
        "The name and phone number you enter, plus the site language. They are sent to the operator through the Telegram messenger and are not stored in a database on the site.",
      ],
      [
        "Form protection (captcha)",
        "A simple arithmetic question is solved right in your browser. No third-party checking services are used, and no cookies are needed for it.",
      ],
      [
        "Google fonts",
        "When the page opens, your browser loads fonts from Google's servers. As with any request to a site, Google receives the device's IP address.",
      ],
    ],
    analyticsTitle: "Visit statistics",
    analyticsLead:
      "The site uses visit statistics provided by Lovable. It uses no cookies, stores nothing on the visitor's device, keeps no IP addresses and cannot tell who visited.",
    analyticsRecords: [
      "which pages are opened and where the visitor came from;",
      "country, browser, operating system and device type (desktop, mobile or tablet);",
      "how long a visitor stays, how fast pages load and which errors occur;",
      "clicks on buttons and links.",
    ],
    analyticsKept:
      "Detailed data is kept for 90 days, daily summaries for a year. Lovable collects this data for us; Lovable's privacy policy explains how it handles it.",
    analyticsBanner:
      "The site has no cookie banner, so all of the above is recorded for every visitor.",
    purposeTitle: "Why we do this",
    purposeText:
      "To call you back about a request and book your session, and to see which parts of the site are worth improving.",
    sharingTitle: "Who receives the data",
    sharingItems: [
      ["Telegram", "delivers the booking request to the studio operator."],
      ["Lovable", "collects visit statistics and site errors."],
      ["Google", "serves the font files."],
    ],
    sharingNote:
      "Data is never sold and never shared with advertising networks. No payment is taken on the site, so no payment data is collected.",
    storageTitle: "How long we keep it",
    storageText:
      "A request stays in the operator's Telegram chat until it is no longer needed; you can ask for it to be deleted sooner.",
    rightsTitle: "Your rights",
    rightsText:
      "You can ask us to correct or delete your data. Call or write to the operator using the contact details above.",
    changesTitle: "Changes",
    changesText:
      "A new version appears on this page. The registration number and e-mail are still missing and will be added once confirmed.",
    contact: "Call the operator",
    footerNote:
      "The operator's registration number and e-mail are not filled in yet — they will be added once confirmed.",
  },
} as const;

function PrivacyPage() {
  const [lang, setLang] = useState<Lang>("ru");
  const t = T[lang];
  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <header className="sticky top-0 z-50 border-b bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-3xl items-center justify-between gap-4 px-5 py-4">
          <Link to="/" className="font-display text-2xl tracking-[0.3em] text-gold-gradient">
            ANGELINA
          </Link>
          <div className="flex items-center gap-4">
            <Link to="/" className="text-xs uppercase tracking-widest text-muted-foreground hover:text-primary">
              {t.back}
            </Link>
            <div className="flex rounded-full border p-1 text-xs">
              {(["ru", "en"] as const).map((l) => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  aria-label={l === "ru" ? "Русский" : "English"}
                  className={`rounded-full px-3 py-1 uppercase transition-all ${
                    lang === l ? "bg-gold-gradient text-primary-foreground" : "text-muted-foreground"
                  }`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-3xl px-5 pb-24 pt-16">
        <h1 className="reveal font-display text-5xl font-light sm:text-7xl">{t.title}</h1>
        <p className="mt-4 text-xs uppercase tracking-widest text-primary">{t.updated}</p>
        <p className="mt-8 text-muted-foreground">{t.intro}</p>

        <section className="mt-14">
          <h2 className="font-display text-3xl">{t.operatorTitle}</h2>
          <dl className="mt-6 rounded-xl border bg-card p-6 text-sm">
            <div className="flex flex-wrap justify-between gap-2 border-b py-3">
              <dt className="text-muted-foreground">{t.operatorStudio}</dt>
              <dd className="font-medium">{t.operatorName}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 border-b py-3">
              <dt className="text-muted-foreground">{t.addressLabel}</dt>
              <dd className="text-right">{lang === "ru" ? ADDRESS_RU : ADDRESS_EN}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 border-b py-3">
              <dt className="text-muted-foreground">{t.phoneLabel}</dt>
              <dd>
                <a href={`tel:${PHONE_TEL}`} className="text-primary hover:underline">
                  {PHONE_VIEW}
                </a>
              </dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 border-b py-3">
              <dt className="text-muted-foreground">{t.ogrnLabel}</dt>
              <dd className="italic text-muted-foreground">{t.pending}</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 py-3">
              <dt className="text-muted-foreground">{t.emailLabel}</dt>
              <dd className="italic text-muted-foreground">{t.pending}</dd>
            </div>
          </dl>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-3xl">{t.dataTitle}</h2>
          <ul className="mt-6 space-y-6">
            {t.dataItems.map(([h, p]) => (
              <li key={h} className="rounded-lg border bg-card p-6">
                <h3 className="font-display text-xl">{h}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p}</p>
              </li>
            ))}
          </ul>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-3xl">{t.analyticsTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.analyticsLead}</p>
          <ul className="mt-4 list-disc space-y-2 pl-6 text-sm text-muted-foreground">
            {t.analyticsRecords.map((r) => (
              <li key={r}>{r}</li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">
            {t.analyticsKept}{" "}
            <a
              href="https://lovable.dev/privacy"
              target="_blank"
              rel="noreferrer"
              className="text-primary underline"
            >
              lovable.dev/privacy
            </a>
            .
          </p>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.analyticsBanner}</p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-3xl">{t.purposeTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.purposeText}</p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-3xl">{t.sharingTitle}</h2>
          <ul className="mt-6 space-y-3">
            {t.sharingItems.map(([h, p]) => (
              <li key={h} className="flex flex-wrap gap-2 border-b py-3 text-sm">
                <span className="font-medium">{h}</span>
                <span className="text-muted-foreground">{p}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.sharingNote}</p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-3xl">{t.storageTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.storageText}</p>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-3xl">{t.rightsTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.rightsText}</p>
          <a
            href={`tel:${PHONE_TEL}`}
            className="mt-6 inline-block rounded-full bg-gold-gradient px-8 py-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-105"
          >
            {t.contact}: {PHONE_VIEW}
          </a>
        </section>

        <section className="mt-14">
          <h2 className="font-display text-3xl">{t.changesTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.changesText}</p>
        </section>

        <p className="mt-16 rounded-lg border border-dashed p-5 text-xs leading-relaxed text-muted-foreground">
          {t.footerNote}
        </p>
      </main>

      <footer className="border-t py-12 text-center">
        <div className="font-display text-3xl tracking-[0.3em] text-gold-gradient">ANGELINA</div>
        <p className="mt-3 text-sm text-muted-foreground">{lang === "ru" ? ADDRESS_RU : ADDRESS_EN}</p>
        <a
          href={`tel:${PHONE_TEL}`}
          className="mt-6 inline-block rounded-full bg-gold-gradient px-8 py-3 text-sm font-semibold uppercase tracking-widest text-primary-foreground transition-transform hover:scale-105"
        >
          {t.contact}: {PHONE_VIEW}
        </a>
        <p className="mt-6 text-xs text-muted-foreground/60">© {new Date().getFullYear()} ANGELINA</p>
      </footer>
    </div>
  );
}
