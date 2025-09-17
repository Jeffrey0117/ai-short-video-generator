// utils/video.js
const ffmpeg = require("fluent-ffmpeg");
const path = require("path");

function generateVideo(audioPath, outputName, imgPath) {
  return new Promise((resolve, reject) => {
    const outputPath = path.join(__dirname, "../public", outputName);
    ffmpeg()
      .input(imgPath)
      .inputOptions(["-loop 1"])
      .input(audioPath)
      .outputOptions([
        "-map",
        "0:v:0",
        "-map",
        "1:a:0",
        "-vf",
        "scale=iw:ih:flags=lanczos,pad=ceil(iw/2)*2:ceil(ih/2)*2",
        "-tune",
        "stillimage",
        "-pix_fmt",
        "yuv420p",
        "-shortest",
      ])
      .videoCodec("libx264")
      .audioCodec("aac")
      .audioBitrate("192k")
      .output(outputPath)
      .on("end", () => resolve(outputPath))
      .on("error", reject)
      .run();
  });
}

module.exports = { generateVideo };
