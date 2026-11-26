import { createServerFn } from "@tanstack/react-start";
import { bookingSchema } from "./booking-consent";

const CHAT_ID = "8619890195";

export const sendBooking = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    bookingSchema.parse(d),
  )
  .handler(async ({ data }) => {
    const token = process.env["TELEGRAM_BOT_TOKEN"];
    if (!token) throw new Error("TELEGRAM_BOT_TOKEN is not configured");
    const text = `💛 Новая заявка ANGELINA\n\nИмя: ${data.name}\nТелефон: ${data.phone}\nЯзык сайта: ${data.lang}\n\nСогласие: обработка имени и телефона для обратного звонка и записи на процедуру, передача заявки оператору через Telegram.\nРедакция согласия: ${data.consentVersion}\nПолучено: ${new Date().toISOString()}`;
    const res = await fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ chat_id: CHAT_ID, text }),
    });
    if (!res.ok) {
      const body = await res.text();
      console.error(`Telegram failed [${res.status}]: ${body}`);
      throw new Error(`Telegram failed [${res.status}]`);
    }
    return { ok: true };
  });
