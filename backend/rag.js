// backend/rag.js
const express = require("express");
const cors = require("cors");
const natural = require("natural");
const data = require("./data");

const app = express();
app.use(cors());
app.use(express.json());

// tokenizer + similarity
const tokenizer = new natural.WordTokenizer();

function getBestMatch(query) {
  let tokensQ = tokenizer.tokenize(query.toLowerCase());

  let bestScore = 0;
  let bestDoc = "No relevant answer found.";

  data.forEach(doc => {
    let tokensD = tokenizer.tokenize(doc.text.toLowerCase());
    let intersection = tokensQ.filter(t => tokensD.includes(t)).length;
    let score = intersection / tokensQ.length;

    if (score > bestScore) {
      bestScore = score;
      bestDoc = doc.text;
    }
  });

  return bestDoc;
}

app.post("/ask", (req, res) => {
  const { question } = req.body;
  if (!question) return res.status(400).json({ error: "Question is required" });

  const answer = getBestMatch(question);
  res.json({ answer });
});

app.listen(4000, () => {
  console.log("RAG backend running on http://localhost:4000");
});
