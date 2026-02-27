/**
 * Mantasaur AI Referral Detector — Server Example
 * A minimal Express server that ingests AI referral events.
 *
 * Usage:
 *   npm install express
 *   node server-example.js
 *
 * Then point your detector's data-endpoint to http://localhost:3000/ingest
 */

const express = require("express");
const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use(express.text());

// In-memory store (replace with your database in production)
const events = [];

app.post("/ingest", (req, res) => {
  let payload;

  try {
    payload = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
  } catch (err) {
    return res.status(400).json({ error: "Invalid JSON" });
  }

  events.push(payload);

  console.log(
    `[${payload.timestamp}] AI Referral: ${payload.source} → ${payload.url} (${payload.intent}, ${payload.confidence} confidence)`
  );

  res.status(200).json({ status: "ok" });
});

// Simple dashboard endpoint
app.get("/dashboard", (req, res) => {
  const summary = {};

  for (const event of events) {
    if (!summary[event.source]) {
      summary[event.source] = { total: 0, research: 0, product_discovery: 0 };
    }
    summary[event.source].total++;
    summary[event.source][event.intent]++;
  }

  res.json({
    total_ai_referrals: events.length,
    by_source: summary,
    last_10: events.slice(-10),
  });
});

app.listen(PORT, () => {
  console.log(`🦖 Mantasaur AI Referral Ingest running on port ${PORT}`);
  console.log(`   POST /ingest  — receive events`);
  console.log(`   GET  /dashboard — view summary`);
});
