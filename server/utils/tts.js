// utils/tts.js
const gTTS = require("node-gtts")("en");
const path = require("path");

function generateTTS(text, filename) {
  return new Promise((resolve, reject) => {
    const filePath = path.join(__dirname, "../public", filename);
    gTTS.save(filePath, text, (err) => {
      if (err) return reject(err);
      resolve(filePath);
    });
  });
}

module.exports = { generateTTS };
