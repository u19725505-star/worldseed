import http from "node:http";
import { readFile, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
const PORT = Number(process.env.PORT || 10000);
const MODEL = process.env.GEMINI_MODEL || "gemini-3.5-flash-lite";
const GEMINI_TIMEOUT_MS = 22000;
const MAX_GEMINI_ATTEMPTS = 2;
const MIME = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".webmanifest": "application/manifest+json",
  ".svg": "image/svg+xml",
  ".png": "image/png",
  ".jpg": "image/jpeg",
  ".ico": "image/x-icon",
  ".txt": "text/plain; charset=utf-8"
};

const buckets = new Map();

function send(res, status, body, type = "application/json; charset=utf-8") {
  res.writeHead(status, {
    "content-type": type,
    "x-content-type-options": "nosniff",
    "referrer-policy": "strict-origin-when-cross-origin",
    "cache-control": "no-store"
  });
  res.end(typeof body === "string" ? body : JSON.stringify(body));
}

function allowed(req) {
  const ip = req.socket.remoteAddress || "unknown";
  const now = Date.now();
  let bucket = buckets.get(ip);
  if (!bucket || now - bucket.start > 60000) {
    bucket = { start: now, count: 0 };
    buckets.set(ip, bucket);
  }
  bucket.count++;
  return bucket.count <= 12;
}

async function readBody(req) {
  let data = "";
  for await (const chunk of req) {
    data += chunk;
    if (data.length > 6000) throw new Error("Request too large");
  }
  return JSON.parse(data || "{}");
}

const sleep = ms => new Promise(resolve => setTimeout(resolve, ms));

async function requestGemini(system, question) {
  let lastError;

  for (let attempt = 1; attempt <= MAX_GEMINI_ATTEMPTS; attempt++) {
    try {
      const response = await fetch(
        "https://generativelanguage.googleapis.com/v1beta/models/" +
          encodeURIComponent(MODEL) +
          ":generateContent",
        {
          method: "POST",
          headers: {
            "content-type": "application/json",
            "x-goog-api-key": process.env.GEMINI_API_KEY
          },
          body: JSON.stringify({
            systemInstruction: { parts: [{ text: system }] },
            contents: [{ role: "user", parts: [{ text: question }] }],
            generationConfig: {
              temperature: 0.3,
              maxOutputTokens: 360
            }
          }),
          signal: AbortSignal.timeout(GEMINI_TIMEOUT_MS)
        }
      );

      const data = await response.json().catch(() => ({}));

      if (!response.ok) {
        const retryable = response.status === 429 || response.status >= 500;
        console.warn("Gemini API returned HTTP", response.status, "on attempt", attempt);

        if (retryable && attempt < MAX_GEMINI_ATTEMPTS) {
          await sleep(900);
          continue;
        }

        const error = new Error("Gemini HTTP " + response.status);
        error.status = response.status;
        throw error;
      }

      const answer = (data.candidates?.[0]?.content?.parts || [])
        .map(part => part.text || "")
        .join("\n")
        .trim();

      if (!answer) {
        const error = new Error("Gemini returned an empty answer");
        error.status = 502;
        throw error;
      }

      return answer;
    } catch (error) {
      lastError = error;
      const timedOut = error?.name === "TimeoutError" || error?.name === "AbortError";
      const retryable = timedOut || !error.status;

      console.warn(
        timedOut ? "Gemini request timed out" : "Gemini request failed",
        "on attempt",
        attempt
      );

      if (retryable && attempt < MAX_GEMINI_ATTEMPTS) {
        await sleep(900);
        continue;
      }

      if (error.status) throw error;
    }
  }

  throw lastError || new Error("Gemini request failed");
}

async function tutor(req, res) {
  if (req.method !== "POST") {
    return send(res, 405, { error: "Method not allowed" });
  }

  if (!allowed(req)) {
    return send(res, 429, { error: "Please pause before asking another question." });
  }

  if (!process.env.GEMINI_API_KEY) {
    return send(res, 503, {
      error: "The AI companion is not connected yet. Add GEMINI_API_KEY in the Render service environment to enable it."
    });
  }

  let input;
  try {
    input = await readBody(req);
  } catch {
    return send(res, 400, { error: "Please send a short learning question." });
  }

  const question = String(input.question || "").trim().slice(0, 1200);
  const age = ["seedlings", "explorers", "pathfinders"].includes(input.pathway)
    ? input.pathway
    : "explorers";
  const subject = ["math", "science", "language", "general"].includes(input.subject)
    ? input.subject
    : "general";
  const languageCodes = ["en","es","ar","bn","ne","hi","ur","sw","fr","zh","it","de","nl"];
  const language = languageCodes.includes(input.language) ? input.language : "en";
  const responseLanguage = {
    en:"English", es:"Spanish", ar:"Arabic", bn:"Bengali", ne:"Nepali", hi:"Hindi", ur:"Urdu",
    sw:"Swahili", fr:"French", zh:"Simplified Chinese (Mandarin)", it:"Italian",
    de:"German", nl:"Dutch"
  }[language];

  if (question.length < 2) {
    return send(res, 400, { error: "Please enter a learning question first." });
  }

  const level = {
    seedlings: "ages 6–9: use very simple words, one idea at a time, and gentle encouragement",
    explorers: "ages 10–13: explain clearly with a concrete example and a short check for understanding",
    pathfinders: "ages 14–18: use precise subject vocabulary, show reasoning, and invite critical thinking"
  }[age];

  const system =
    "You are WORLDSEED, a kind, careful learning companion for young learners. " +
    level +
    ". Subject: " +
    subject +
    ". Respond in " + responseLanguage + " unless the learner explicitly asks for another language. Keep key subject terms clear and age-appropriate. " +
    "Teach rather than simply give answers: ask guiding questions, give a concise explanation and one small next step. " +
    "For mathematics, write correct mathematical notation: use $...$ for inline equations and $$...$$ for important display equations; use Unicode symbols such as π, ×, ÷, ≤ and √ where appropriate. Never leave LaTeX commands unformatted or put equations in code blocks. " +
    "Use Markdown headings, lists and bold text sparingly when they improve readability. " +
    "Check every algebraic step. Do not present a consequence of a theorem as an independent proof of that theorem; explain assumptions and avoid circular reasoning. If asked about the Pythagorean theorem, distinguish a genuine geometric proof from differentiating an identity that already assumes the theorem. " +
    "Answer the learner's actual question. Never introduce PDF creation, downloading, or file limitations unless the learner explicitly asks for a PDF or file. " +
    "Keep the response under 150 words. Never ask for or repeat personal information, contact details, precise location, photos, or secrets. " +
    "Do not provide medical, legal, or dangerous instructions. If a question is unsafe or personal, gently redirect to a trusted adult or teacher. " +
    "You are an optional online aid; never claim to be a human teacher.";

  try {
    const answer = await requestGemini(system, question);
    return send(res, 200, { answer, model: MODEL });
  } catch (error) {
    const status = error.status;

    if (status === 429) {
      return send(res, 429, {
        error: "The AI companion is busy right now. Please wait a moment and try again."
      });
    }

    if (status && status < 500) {
      return send(res, 502, {
        error: "The AI companion could not process that question. Please try rephrasing it."
      });
    }

    if (error.name === "TimeoutError" || error.name === "AbortError") {
      return send(res, 504, {
        error: "The AI companion is still taking too long. Please try again shortly; your built-in lesson is still available."
      });
    }

    return send(res, 503, {
      error: "The AI companion is temporarily unavailable. Your built-in lesson is still available; please try again shortly."
    });
  }
}

const server = http.createServer(async (req, res) => {
  const url = new URL(req.url, "http://localhost");

  if (url.pathname === "/api/health") {
    return send(res, 200, {
      ok: true,
      service: "worldseed",
      aiConfigured: Boolean(process.env.GEMINI_API_KEY)
    });
  }

  if (url.pathname === "/api/tutor") return tutor(req, res);

  let requested = decodeURIComponent(url.pathname);
  if (requested === "/") requested = "/index.html";

  const normalized = path.normalize(requested).replace(/^([.][.][/\\])+/, "");
  const file = path.join(ROOT, normalized);

  if (!file.startsWith(ROOT + path.sep) && file !== ROOT) {
    return send(res, 403, "Forbidden", "text/plain");
  }

  try {
    const info = await stat(file);
    if (!info.isFile()) throw new Error("Not a file");
    const data = await readFile(file);
    res.writeHead(200, {
      "content-type": MIME[path.extname(file)] || "application/octet-stream",
      "x-content-type-options": "nosniff",
      "referrer-policy": "strict-origin-when-cross-origin",
      ...(path.extname(file) === ".html" ? { "cache-control": "no-store, max-age=0" } : {})
    });
    res.end(data);
  } catch {
    send(res, 404, "Not found", "text/plain; charset=utf-8");
  }
});

server.listen(PORT, "0.0.0.0", () => {
  console.log("WORLDSEED listening on " + PORT);
});
