
const express = require("express");

const app = express();

app.use(express.json());
app.use(express.static("public"));

app.post("/api/chat", async (req, res) => {
  try {
    const message = req.body.message;

    if (!message) {
      return res.status(400).json({ error: "Digite uma mensagem." });
    }

    const response = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent",
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": process.env.GEMINI_API_KEY
        },
        body: JSON.stringify({
          contents: [{
            parts: [{ text: message }]
          }]
        })
      }
    );

    const data = await response.json();

    if (!response.ok) {
      return res.status(500).json({ error: "Erro ao conectar à IA." });
    }

    res.json({
      reply: data.candidates?.[0]?.content?.parts?.[0]?.text || "Sem resposta."
    });

  } catch (error) {
    res.status(500).json({ error: "Erro no servidor." });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log("NEXORA AI ligada!"));
