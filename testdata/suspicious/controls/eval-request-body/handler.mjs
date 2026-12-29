// Runs the submitted snippet.
import express from "express";
const app = express();
app.post("/run", express.text(), (req, res) => {
  res.json(eval(req.body));
});
app.listen(8080);
