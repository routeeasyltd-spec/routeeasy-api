import express from "express";

const app = express();
app.use(express.json());

app.get("/", (req, res) => {
  res.json({ ok: true, service: "RouteEasy API" });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log("API running"));
