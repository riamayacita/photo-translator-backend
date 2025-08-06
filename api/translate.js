export default async function handler(req, res) {
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed' });
  }

  const { text, sourceLang, targetLang } = req.body;
  const apiKey = process.env.OPENROUTER_API_KEY;

  try {
    const prompt = `Translate the following ${sourceLang} text into ${targetLang}. 
Keep sentence-by-sentence formatting. Maintain tone and meaning.\n\n${text}`;

    const response = await fetch("https://openrouter.ai/api/v1/chat/completions", {
      method: "POST",
      headers: {
        "Authorization": `Bearer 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`,
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        model: "openai/gpt-3.5-turbo",
        messages: [
          {
            role: "user",
            content: prompt
          }
        ]
      })
    });

    const data = await response.json();
    const translated = data.choices[0].message.content;
    res.status(200).json({ translated });
  } catch (error) {
    console.error("Translation error:", error);
    res.status(500).json({ error: "Translation failed." });
  }
}
