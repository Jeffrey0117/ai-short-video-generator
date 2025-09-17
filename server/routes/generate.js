const express = require("express");
const router = express.Router();

// POST /api/generate
// body: { word: 'innovation' }
router.post("/", async (req, res) => {
  const { word } = req.body;
  if (!word) {
    return res.status(400).json({ error: "Missing word" });
  }

  const { generateWordExample } = require("../utils/openai");
  const { generateTTS } = require("../utils/tts");
  const { generateVideo } = require("../utils/video");
  const { htmlToImage } = require("../utils/html2img");
  const path = require("path");

  try {
    // 產生例句
    const result = await generateWordExample(word);
    // TODO: 串接 TTS 與 ffmpeg 產生 mp4
    // 產生語音（檔名唯一避免覆蓋）
    const ts = Date.now();
    const audioName = `${ts}_${word}.mp3`;
    await generateTTS(result.example, audioName);
    const audioPath = path.join(__dirname, "../public", audioName);

    // 產生圖片（用 puppeteer）
    const imgName = `${ts}_${word}.png`;
    await htmlToImage(result, imgName);
    const imgPath = path.join(__dirname, "../public", imgName);

    // 合成影片（用剛產生的圖片）
    const videoName = `${ts}_${word}.mp4`;
    await generateVideo(audioPath, videoName, imgPath);

    // 回傳影片連結
    res.json({
      ...result,
      videoUrl: `/public/${videoName}`,
    });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "AI 例句生成失敗" });
  }
});

module.exports = router;
