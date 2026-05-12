const http = require("http");
const fs = require("fs");
const path = require("path");
const https = require("https");

function loadEnv() {
  const envPath = path.join(__dirname, ".env");
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, "utf8").split("\n");
  lines.forEach((line) => {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) return;
    const eqIdx = trimmed.indexOf("=");
    if (eqIdx === -1) return;
    const key = trimmed.slice(0, eqIdx).trim();
    const val = trimmed.slice(eqIdx + 1).trim().replace(/^["']|["']$/g, "");
    process.env[key] = val;
  });
}

loadEnv();

const USE_MOCK_AI = process.env.USE_MOCK_AI === "true";
const API_KEY = process.env.ANTHROPIC_API_KEY;
const PORT = process.env.PORT || 3000;

if (!USE_MOCK_AI && (!API_KEY || API_KEY === "your-api-key-here")) {
  console.error("\n❌ ANTHROPIC_API_KEY is missing or not set in .env");
  console.error("   Either add a real key or set USE_MOCK_AI=true.\n");
  process.exit(1);
}

const MIME = {
  ".html": "text/html",
  ".css": "text/css",
  ".js": "application/javascript",
  ".json": "application/json",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".svg": "image/svg+xml",
  ".ico": "image/x-icon",
};

function readBody(req) {
  return new Promise((resolve, reject) => {
    let data = "";
    req.on("data", (chunk) => (data += chunk));
    req.on("end", () => resolve(data));
    req.on("error", reject);
  });
}

function callAnthropic(body) {
  return new Promise((resolve, reject) => {
    const options = {
      hostname: "api.anthropic.com",
      path: "/v1/messages",
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-api-key": API_KEY,
        "anthropic-version": "2023-06-01",
        "Content-Length": Buffer.byteLength(body),
      },
    };

    const req = https.request(options, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => resolve({ status: res.statusCode, body: data }));
    });

    req.on("error", reject);
    req.write(body);
    req.end();
  });
}

function extractTopics(text) {
  const m = text.match(/Topics:\s*([^\n]+)/i);
  if (!m) return [];
  return m[1]
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);
}

function mockReply(body) {
  let payload = {};
  try {
    payload = JSON.parse(body);
  } catch {
    payload = {};
  }

  const system = String(payload.system || "");
  const user = String(payload.messages?.[0]?.content || "");

  if (system.includes("valid JSON array")) {
    const topics = extractTopics(user);
    const arr = (topics.length ? topics : ["Basics", "Practice", "Projects"]).map(
      (t, i) => ({
        name: t,
        status: i === 0 ? "mastered" : i === 1 ? "learning" : "todo",
        progress: i === 0 ? 90 : i === 1 ? 55 : 10,
      })
    );
    return JSON.stringify(arr, null, 2);
  }

  if (system.toLowerCase().includes("study plan")) {
    return `Week 1: Build the foundation
- Topics: core concepts and setup
- Daily split: 30% learning, 70% practice
- Practice: solve one small task each day
- Milestone: finish setup and first mini project

Week 2: Strengthen skills
- Topics: intermediate concepts
- Daily split: 40% learning, 60% practice
- Practice: revise notes and build exercises
- Milestone: complete a second mini project

Week 3: Apply everything
- Topics: revision and project work
- Daily split: 20% learning, 80% practice
- Practice: work on a real portfolio-style project
- Milestone: complete an end-to-end project`;
  }

  return `## Knowledge State Summary
The learner has a basic starting point and can grow quickly with guided practice.

## Critical Learning Gaps
- Needs a clearer foundation
- Needs more hands-on practice
- Needs structured revision

## Strengths to Build On
- Motivation to learn
- Basic familiarity with the subject
- Good potential for project-based learning

## Recommended Starting Point
Start with fundamentals, then move to small exercises and one guided project.

## Estimated Time to Achieve Goal
A few weeks to a few months depending on weekly study time.`;
}

const server = http.createServer(async (req, res) => {
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type");

  if (req.method === "OPTIONS") {
    res.writeHead(204);
    res.end();
    return;
  }

  if (req.method === "POST" && req.url === "/api/chat") {
    try {
      const body = await readBody(req);

      if (USE_MOCK_AI) {
        res.writeHead(200, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ content: [{ text: mockReply(body) }] }));
        return;
      }

      const result = await callAnthropic(body);
      res.writeHead(result.status, { "Content-Type": "application/json" });
      res.end(result.body);
    } catch (err) {
      console.error("API error:", err.message);
      res.writeHead(500, { "Content-Type": "application/json" });
      res.end(JSON.stringify({ error: err.message }));
    }
    return;
  }

  let filePath = path.join(
    __dirname,
    "public",
    req.url === "/" ? "index.html" : req.url
  );
  const ext = path.extname(filePath) || ".html";

  if (!fs.existsSync(filePath)) {
    filePath = path.join(__dirname, "public", "index.html");
  }

  try {
    const content = fs.readFileSync(filePath);
    res.writeHead(200, { "Content-Type": MIME[ext] || "text/plain" });
    res.end(content);
  } catch {
    res.writeHead(404);
    res.end("Not found");
  }
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
  console.log(USE_MOCK_AI ? "Mock AI mode enabled" : "Anthropic mode enabled");
});