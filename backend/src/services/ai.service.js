import axios from "axios";

export default async function generateFromAI(prompt) {
  try {
    const response = await axios.post(
      "https://openrouter.ai/api/v1/chat/completions",
      {
        model: "deepseek/deepseek-chat", // cheap and very good
        messages: [
          {
            role: "system",
            content: `
You are an AI website generator.

Return ONLY valid JSON.

Format:
{
  "pages":[
    {
      "name":"Home",
      "html":"<h1>Title</h1>",
      "css":"body{font-family:sans-serif}"
    }
  ]
}
`
          },
          {
            role: "user",
            content: prompt
          }
        ],
        temperature: 0.7
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          "Content-Type": "application/json"
        }
      }
    );

    const text = response.data.choices[0].message.content;

    // extract JSON safely
    const match = text.match(/\{[\s\S]*\}/);

    if (!match) {
      throw new Error("No JSON found");
    }

    return JSON.parse(match[0]);

  } catch (err) {
    console.error("OpenRouter error:", err.response?.data || err.message);
    throw err;
  }
}
