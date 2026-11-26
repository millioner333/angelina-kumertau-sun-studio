import { createFileRoute, Link } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { LegalLinks } from "@/components/privacy-controls";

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
    operatorName: "Кожаров Артём Игоревич, самозанятый",
    operatorStudio: "Студия моментального загара ANGELINA",
    addressLabel: "Адрес",
    phoneLabel: "Телефон",
    ogrnLabel: "ОГРНИП",
    innLabel: "ИНН",
    legalAddressLabel: "Почтовый адрес оператора",
    emailLabel: "E-mail",
    pending: "не указан — будет добавлен после уточнения",
    dataTitle: "Какие данные мы собираем",
    dataItems: [
      [
        "Форма записи",
        "Имя и телефон, которые вы вводите, язык сайта, отметка о согласии, редакция согласия и время получения заявки. Эти данные передаются оператору через Telegram для обратного звонка и согласования записи на процедуру. Базы заявок на сайте нет; данные хранятся в переписке оператора. Рассылки, реклама и сведения о здоровье этой формой не собираются.",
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
      "На сайте работает статистика посещений от Lovable. Она не использует cookies, ничего не сохраняет на устройстве посетителя, не хранит IP-адреса и не определяет, кто именно зашёл на сайт.",
    analyticsRecords: [
      "какие страницы открывают и откуда пришёл посетитель;",
      "страну, браузер, операционную систему и тип устройства (компьютер, телефон или планшет);",
      "сколько времени человек на странице, как быстро загружаются страницы и какие ошибки возникают;",
      "клики по кнопкам и ссылкам.",
    ],
    analyticsKept:
      "Подробные данные хранятся 90 дней, ежедневные сводки — один год. Lovable собирает эти данные для нас. Политика конфиденциальности Lovable объясняет, как он их обрабатывает:",
    analyticsBanner:
      "Баннер запрашивает выбор у всех посетителей и передаёт его в Google Consent Mode: клики учитываются только после принятия аналитической категории. Если браузер передаёт Global Privacy Control, клики не учитываются даже после принятия. Посещения страниц, время на странице, скорость загрузки и ошибки учитываются для каждого посетителя независимо от выбора, без cookies и без определения личности. Выбор хранится в браузере до 12 месяцев; после отказа баннер повторно спрашивает через 183 дня.",
    purposeTitle: "Зачем мы это делаем",
    purposeText:
      "Имя и телефон используются только для обратного звонка и согласования записи на процедуру. Основание — отдельное добровольное согласие в форме, без заранее установленной отметки. Статистика служит для оценки посещаемости, исправления ошибок и улучшения сайта; разрешение на клики задаётся отдельно в настройках cookies. Согласие на запись не означает согласия на рекламу.",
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
      "По подтверждению оператора заявки и отметки о согласии в Telegram сейчас хранятся бессрочно. Бессрочное хранение не является автоматически допустимым: после достижения цели обработки данные должны быть удалены, если нет отдельного законного основания для их дальнейшего хранения. Автоматическое удаление переписки сайтом не настроено; удаление выполняет оператор вручную по запросу. Сроки статистики и сохранения выбора cookies указаны выше. Сам сайт не хранит введённые данные в localStorage и очищает поля после успешной отправки.",
    rightsTitle: "Ваши права",
    rightsText:
      "Вы можете получить сведения об обработке и получателях, запросить доступ к своим данным, исправление, прекращение обработки или удаление, а также отозвать согласие и обратиться в Роскомнадзор. Для отзыва или удаления свяжитесь с оператором по указанному телефону либо лично в студии; назовите телефон из заявки и примерную дату обращения, чтобы оператор нашёл запись. Не отправляйте паспорт через форму. Оператор подтверждает запрос и вручную удаляет доступные ему сообщения с заявкой и отметкой согласия в Telegram, если нет законных оснований для дальнейшего хранения; срок и результат сообщает вам. Удаление копий у получателей и технических резервных копий Telegram сайт не может гарантировать. E-mail для письменных запросов пока не подтверждён. Запрос не отменяет законность обработки до отзыва.",
    cookiesTitle: "Cookies и защита данных",
    cookiesText: "Техническая категория необходима для работы сайта: хостинг Lovable устанавливает строго необходимый cookie, а выбор категорий сохраняется сайтом в localStorage. Аналитическая категория предоставляется Lovable. Маркетинговые сервисы не подключены, эта категория пока не используется. Изменить выбор можно в «Настройках cookies» внизу любой страницы. Предпросмотр доступен по HTTPS; адрес сайта после публикации также предоставляется по HTTPS. Доставка заявки в Telegram выполняется по HTTPS. Шифрование соединения не заменяет требования к хранению, доступу и локализации персональных данных; параметры инфраструктуры и передачи зарубежным сервисам оператору нужно проверить до начала обработки.",
    changesTitle: "Изменения",
    changesText:
      "Новая редакция появляется на этой странице. Пока e-mail и почтовый адрес оператора не указаны, они будут добавлены после уточнения.",
    contact: "Позвонить оператору",
    footerNote:
      "Почтовый адрес оператора и e-mail пока не подтверждены. Адрес выше — адрес студии. Уведомление Роскомнадзору этим сайтом не подано.",
  },
  en: {
    back: "Home",
    title: "Privacy Policy",
    updated: "Current version dated: 26 November 2026.",
    intro:
      "This page explains what data the ANGELINA instant tanning studio website collects, why it is needed and who receives it.",
    operatorTitle: "Data controller",
    operatorName: "Kozharov Artem Igorevich, self-employed",
    operatorStudio: "ANGELINA instant tanning studio",
    addressLabel: "Address",
    phoneLabel: "Phone",
    ogrnLabel: "Registration number (OGRNIP)",
    innLabel: "Tax identification number (INN)",
    legalAddressLabel: "Operator postal address",
    emailLabel: "E-mail",
    pending: "not filled in yet — to be added once confirmed",
    dataTitle: "What data we collect",
    dataItems: [
      [
        "Booking form",
        "Your name and phone number, site language, consent confirmation, consent version and request receipt time are sent to the operator through Telegram for a callback and booking. There is no booking database on the site; requests remain in the operator's chat. This form does not collect health data or subscribe you to advertising or newsletters.",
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
      "All visitors are asked for their choice, which is sent to Google Consent Mode. Clicks are recorded only after analytics acceptance, and never when the browser sends Global Privacy Control, even after acceptance. Page visits, time on page, page speed and errors are recorded for every visitor regardless of their choice, without cookies and without identifying anyone. Choices are saved in the browser for up to 12 months; refusal is asked about again after 183 days.",
    purposeTitle: "Why we do this",
    purposeText:
      "Your name and phone number are used for a callback and arranging your session, based on separate voluntary consent with an initially unchecked box. Statistics help measure visits and fix errors. Click permission is a separate cookie setting. Booking consent is not advertising consent.",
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
      "The operator confirms that Telegram requests and consent records are currently kept indefinitely. Indefinite retention is not automatically lawful: once the processing purpose is achieved, data must be deleted unless a separate legal retention ground applies. The site does not automatically delete chat messages; the operator handles deletion requests manually. Analytics and preference retention periods are stated above. Form data is not saved in localStorage and fields are cleared after a successful submission.",
    rightsTitle: "Your rights",
    rightsText:
      "You can request information about processing and recipients, access, correction, cessation or deletion; withdraw consent; or contact Roskomnadzor. Call the operator at the number above or visit the studio, giving your booking phone number and approximate request date so the record can be found. Do not send your passport through the form. The operator confirms the request and manually deletes available Telegram messages and consent records unless lawful retention grounds apply, and communicates the timeframe and outcome. The site cannot guarantee deletion of recipients' copies or Telegram backups. The e-mail for written requests is not yet confirmed. Withdrawal does not invalidate earlier lawful processing.",
    cookiesTitle: "Cookies and data security",
    cookiesText: "Necessary tools operate the site: Lovable hosting sets a strictly necessary cookie, and the site saves category choices in localStorage. Analytics is provided by Lovable. No marketing services are connected; that category is currently unused. Reopen Cookie settings from any page footer. The preview uses HTTPS, and hosting provides an HTTPS address after publication. Requests to Telegram also use HTTPS. Encryption does not replace data retention, access and localization requirements; the operator must check infrastructure and overseas transfers before processing begins.",
    changesTitle: "Changes",
    changesText:
      "A new version appears on this page. The operator postal address and e-mail are still missing and will be added once confirmed.",
    contact: "Call the operator",
    footerNote:
      "The operator postal address and e-mail are not confirmed. The address above is the studio location. This site has not submitted a Roskomnadzor notification.",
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
              <dt className="text-muted-foreground">{t.innLabel}</dt>
              <dd>026206690993</dd>
            </div>
            <div className="flex flex-wrap justify-between gap-2 border-b py-3">
              <dt className="text-muted-foreground">{t.legalAddressLabel}</dt>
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
          <h2 className="font-display text-3xl">{t.cookiesTitle}</h2>
          <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{t.cookiesText}</p>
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
        <div className="mt-5"><LegalLinks lang={lang} /></div>
      </footer>
    </div>
  );
}
