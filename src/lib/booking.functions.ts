import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const CHAT_ID = "8619890195";

export const sendBooking = createServerFn({ method: "POST" })
  .inputValidator((d) =>
    z.object({ name: z.string().trim().min(1).max(80), phone: z.string().trim().min(3).max(20), lang: z.string().max(5) }).parse(d),
  )
  .handler(async ({ data }) => {
    const token = process.env["TELEGRAM_BOT_TOKEN"];
    if (!token) throw new Error("TELEGRAM_BOT_TOKEN is not configured");
    const text = `💛 Новая заявка ANGELINA\n\nИмя: ${data.name}\nТелефон: ${data.phone}\nЯзык сайта: ${data.lang}`;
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
