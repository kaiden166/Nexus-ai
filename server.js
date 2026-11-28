require("dotenv").config();
const express = require("express");
const path = require("path");

const app = express();
const PORT = Number(process.env.PORT || 3000);
app.use(express.json({ limit: "1mb" }));
app.use(express.static(path.join(__dirname, "public")));

app.get("/api/health", (_req, res) => {
  res.json({ ok: true, app: "NEXUS AI", aiConfigured: Boolean(process.env.OPENAI_API_KEY) });
});

app.post("/api/chat", async (req, res) => {
  try {
    if (process.env.NEXUS_ACCESS_TOKEN) {
      const supplied = req.get("authorization") || "";
      if (supplied !== `Bearer ${process.env.NEXUS_ACCESS_TOKEN}`) {
        return res.status(401).json({ error: "Access token tidak valid." });
      }
    }
    if (!process.env.OPENAI_API_KEY) {
      return res.status(503).json({ error: "OpenAI belum dikonfigurasi. Tambahkan OPENAI_API_KEY di Environment hosting." });
    }
    const messages = Array.isArray(req.body.messages) ? req.body.messages : [];
    const clean = messages.slice(-20).filter(m =>
      m && ["user", "assistant"].includes(m.role) && typeof m.content === "string"
    );
    if (!clean.length) return res.status(400).json({ error: "Pesan belum diisi." });

    const payload = {
      model: process.env.OPENAI_MODEL || "gpt-4.1-mini",
      instructions: "Kamu adalah NEXUS AI, asisten pribadi yang ramah, jelas, dan membantu. Jawab dalam bahasa yang digunakan pengguna. Jika memakai hasil web, jelaskan sumber secara ringkas.",
      input: clean.map(m => ({ role: m.role, content: m.content })),
      store: false
    };
    if (req.body.webSearch === true) payload.tools = [{ type: "web_search_preview" }];

    const response = await fetch("https://api.openai.com/v1/responses", {
      method: "POST",
      headers: {
        "Authorization": `Bearer ${process.env.OPENAI_API_KEY}`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(payload)
    });
    const data = await response.json();
    if (!response.ok) {
      console.error("OpenAI API error:", data.error?.message || response.status);
      return res.status(response.status).json({ error: data.error?.message || "Permintaan AI gagal." });
    }
    const answer = (data.output || [])
      .filter(item => item.type === "message")
      .flatMap(item => item.content || [])
      .filter(item => item.type === "output_text")
      .map(item => item.text)
      .join("\n");
    return res.json({ answer: answer || "Belum ada jawaban dari model.", id: data.id || null });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ error: "Server mengalami kesalahan. Coba lagi." });
  }
});

app.get("*", (_req, res) => res.sendFile(path.join(__dirname, "public", "index.html")));
app.listen(PORT, () => console.log(`NEXUS AI running on port ${PORT}`));
