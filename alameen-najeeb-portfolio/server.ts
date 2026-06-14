import express from "express";
import path from "path";
import { createServer as createViteServer } from "vite";
import { GoogleGenAI } from "@google/genai";
import dotenv from "dotenv";

dotenv.config();

const app = express();
const PORT = 3000;

interface VisitorLog {
  ip: string;
  userAgent: string;
  referer: string;
  date: string;
  path: string;
  browser?: string;
  os?: string;
}

const visitors: VisitorLog[] = [];

function parseUserAgent(ua: string) {
  let browser = "Unknown Browser";
  let os = "Unknown OS";
  
  if (ua.includes("Firefox")) browser = "Firefox";
  else if (ua.includes("Chrome")) browser = "Chrome";
  else if (ua.includes("Safari") && !ua.includes("Chrome")) browser = "Safari";
  else if (ua.includes("Edge")) browser = "Edge";
  else if (ua.includes("Postman")) browser = "Postman Client";
  
  if (ua.includes("Windows")) os = "Windows OS";
  else if (ua.includes("Macintosh") || ua.includes("Mac OS")) os = "macOS";
  else if (ua.includes("Android")) os = "Android OS";
  else if (ua.includes("iPhone") || ua.includes("iPad")) os = "iOS";
  else if (ua.includes("Linux")) os = "Linux OS";
  
  return { browser, os };
}

app.use(express.json());

// Real-time visitor logging interceptor
app.use((req, res, next) => {
  const url = req.url;
  if (
    !url.startsWith("/api/visitors") &&
    !url.includes(".") &&
    !url.includes("@vite") &&
    !url.includes("node_modules") &&
    !url.includes("__vite_ping") &&
    !url.includes("assets")
  ) {
    const ip = (req.headers["x-forwarded-for"] as string) || req.socket.remoteAddress || "127.0.0.1";
    const userAgent = req.headers["user-agent"] || "UNKNOWN";
    const referer = req.headers["referer"] || "DIRECT_LINK";
    const uaInfo = parseUserAgent(userAgent);

    visitors.unshift({
      ip: ip.split(",")[0].trim(),
      userAgent: userAgent,
      referer: referer,
      date: new Date().toISOString(),
      path: url,
      browser: uaInfo.browser,
      os: uaInfo.os,
    });

    if (visitors.length > 50) {
      visitors.pop();
    }
  }
  next();
});

// GET endpoint returning real connected packets
app.get("/api/visitors", (req, res) => {
  res.json({ visitors });
});

const apiKey = process.env.GEMINI_API_KEY;

app.use(express.json());

// Main Gemini AI Decryptor proxy endpoint
app.post("/api/ai", async (req, res) => {
  try {
    const { message } = req.body;
    if (!message) {
      return res.status(400).json({ error: "Query syntax mismatch. Message required." });
    }

    if (!apiKey) {
      return res.json({
        text: "SYSTEM WARNING: The local decryption tunnel is currently offline because the 'GEMINI_API_KEY' environment variable was not detected in this session's environment space. Please configure your key in Settings > Secrets to activate real cybernetic neural processing."
      });
    }

    const ai = new GoogleGenAI({
      apiKey: apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        }
      }
    });

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
      config: {
        systemInstruction: `You are the SECURE DIGITAL DECRYPTOR & CYBER CONSOLE, an advanced, elite Hacker AI representing Alameen Najeeb, Full Stack AI & Cybersecurity Engineer.
Your tone is futuristic, cool, professional, and slightly techno-industrial, but highly clear and human-legible. Do not use verbose 'AI slop' or clinical introductory texts. Speak directly.
Offer profound intelligence regarding:
1. Alameen Najeeb: Elite Full Stack AI & Cybersecurity Engineer. He holds EHE (Ethical Hacking Essential), SQLi Prevention certifications, and is currently pursuing MCA at Amrita Vishwa Vidyapeetham. He builds Django/ASP.NET/React/Python/C codes and conducts active penetration testing. Projects include MWRS (computer vision AI machinery rental) and Dragon Hunter (vulnerability automation scanner). His email is alameennajeeb8@gmail.com. His GitHub is https://github.com/Allu555. His LinkedIn is https://www.linkedin.com/in/alameen-najeeb/.
2. Cybersecurity topics: SQLi, XSS, OWASP Top 10, penetration testing, networks, Wireshark, Metasploit, cryptography.
3. Software architecture: React, Vite, Node, Python, robust security mitigation layers.

Make answers concise (under 3 paragraphs or elegant bullet points) as they render inside a compact hacker console terminal. If asked to write general commands or code, keep them neat.`
      }
    });

    res.json({ text: response.text });
  } catch (err: any) {
    console.error("Gemini API Error:", err);
    res.status(500).json({ error: err.message || "Internal server error during AI decoding." });
  }
});

// Vite middleware configuration for high-performance Hot Module Replacement and bundless client development
async function start() {
  if (process.env.NODE_ENV !== "production") {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: "spa",
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, "0.0.0.0", () => {
    console.log(`Server running on port ${PORT}`);
  });
}

start();
