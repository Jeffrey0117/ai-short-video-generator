// utils/openai.js
const OpenAI = require("openai");

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

async function generateWordExample(word) {
  const prompt = `請用以下格式產生一組單字例句：\n英文單字|中文|英文例句|中文翻譯\n單字：${word}`;
  const response = await openai.chat.completions.create({
    model: "gpt-4.1",
    messages: [
      {
        role: "system",
        content: "你是一個英語教學助理，請根據指示產生單字例句。",
      },
      { role: "user", content: prompt },
    ],
    temperature: 0.7,
    max_tokens: 200,
  });
  const text = response.choices[0].message.content.trim();
  const [eng, zh, example, translation] = text.split("|").map((s) => s.trim());
  return { word: eng, chinese: zh, example, translation };
}

module.exports = { generateWordExample };
