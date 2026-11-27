import express from "express";

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static("public"));

app.get("/", (req, res) => {
  res.sendFile(process.cwd() + "/public/index.html");
});

app.get("/health", (req, res) => {
  res.json({
    status: "ok",
    app: "NOVAI"
  });
});

app.listen(PORT, () => {
  console.log(`NOVAI is running on port ${PORT}`);
});
