require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();
const PORT = process.env.PORT || 5002;

app.use(cors());
app.use(express.json());
app.use("/public", express.static("public"));

const generateRoute = require("./routes/generate");
app.use("/api/generate", generateRoute);

app.get("/", (req, res) => {
  res.send("AI Short Video Generator API");
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
