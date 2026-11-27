import express from "express";
import dotenv from "dotenv";
import path from "node:path";
import { fileURLToPath } from "node:url";

dotenv.config();
const app = express();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
app.use(express.json({ limit: "2mb" }));
app.use(express.static(path.join(__dirname, "public")));
app.get("/health", (_req, res) => res.json({ ok: true, app: "NOVAI" }));

app.post("/api/chat", async (req, res) => {
  try {
    const { messages } = req.body ?? {};
    if (!Array.isArray(messages) || messages.length === 0) {
      return res.status(400).json({ error: "پیامی برای ارسال وجود ندارد." });
    }
    if (!process.env.AI_API_KEY) {
      return res.status(503).json({
        error: "اتصال هوش مصنوعی هنوز تنظیم نشده است. مدیر سایت باید AI_API_KEY را در تنظیمات سرور وارد کند."
      });
    }

    const base = (process.env.AI_BASE_URL || "https://api.openai.com/v1").replace(/\/$/, "");
    const model = process.env.AI_MODEL || "gpt-4o-mini";
    const response = await fetch(`${base}/chat/completions`, {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.AI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model,
        messages: [
          { role: "system", content: "تو NOVAI هستی؛ یک دستیار مفید، دقیق و خوش‌برخورد. به زبان کاربر پاسخ بده و برای کاربر نوجوان، ایمن و مناسب سن پاسخ بده." },
          ...messages.slice(-20).map(m => ({
            role: m.role === "assistant" ? "assistant" : "user",
            content: String(m.content || "").slice(0, 12000)
          }))
        ],
        temperature: 0.7
      })
    });

    const data = await response.json().catch(() => ({}));
    if (!response.ok) {
      console.error("AI provider error:", response.status, data);
      return res.status(502).json({ error: "سرویس هوش مصنوعی پاسخ نداد. تنظیمات اتصال را بررسی کنید." });
    }
    const answer = data.choices?.[0]?.message?.content;
    if (!answer) return res.status(502).json({ error: "پاسخ معتبری از سرویس دریافت نشد." });
    res.json({ reply: answer });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: "خطای سرور رخ داد. دوباره تلاش کن." });
  }
});

const port = process.env.PORT || 3000;
app.listen(port, "0.0.0.0", () => console.log(`NOVAI is running on port ${port}`));