import express from "express";
import type { Request, Response } from "express";
import path from "node:path";
import fs from "node:fs";
import { GoogleGenAI, Type } from "@google/genai";

const MODEL_NAME = "gemini-4-hydrogen";

function getGeminiClient(): GoogleGenAI {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === "PLACEHOLDER_API_KEY") {
    throw Object.assign(
      new Error("GEMINI_API_KEY belum dikonfigurasi di server."),
      { status: 503 }
    );
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        "User-Agent": "aistudio-build",
      },
    },
  });
}

async function withRetry<T>(fn: () => Promise<T>, maxRetries = 2): Promise<T> {
  let lastError: unknown;
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await fn();
    } catch (err: unknown) {
      lastError = err;
      const status =
        typeof err === "object" && err !== null && "status" in err
          ? Number((err as { status?: unknown }).status)
          : 0;
      const isRetryable = status === 429 || status === 503 || status === 500;
      if (!isRetryable || attempt === maxRetries) {
        throw err;
      }
      const delayMs = 400 * Math.pow(2, attempt);
      await new Promise((resolve) => setTimeout(resolve, delayMs));
    }
  }
  throw lastError;
}

function sendApiError(res: Response, err: unknown, fallbackMessage: string) {
  const statusRaw =
    typeof err === "object" && err !== null && "status" in err
      ? Number((err as { status?: unknown }).status)
      : 500;
  const status = statusRaw >= 400 && statusRaw < 600 ? statusRaw : 500;
  const message =
    err instanceof Error && err.message ? err.message : fallbackMessage;
  res.status(status).json({ error: message });
}

async function startServer() {
  const app = express();
  app.use(express.json());

  app.post("/api/gemini/bible-quiz", async (_req: Request, res: Response) => {
    try {
      const ai = getGeminiClient();
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents:
            "Buat 5 pertanyaan kuis Alkitab dasar pilihan ganda dalam bahasa Indonesia.",
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  question: { type: Type.STRING },
                  options: { type: Type.ARRAY, items: { type: Type.STRING } },
                  answer: {
                    type: Type.INTEGER,
                    description: "Index of correct answer (0-3)",
                  },
                },
                required: ["question", "options", "answer"],
              },
            },
          },
        })
      );

      const text = response.text?.trim();
      if (!text) {
        throw new Error("Respons kosong dari layanan AI.");
      }

      const questions = JSON.parse(text);
      if (!Array.isArray(questions)) {
        throw new Error("Format kuis tidak valid.");
      }

      res.json({ questions });
    } catch (err: unknown) {
      console.error("Error generating bible quiz:", err);
      sendApiError(res, err, "Gagal menyiapkan kuis Alkitab.");
    }
  });

  app.post("/api/gemini/daily-verse", async (_req: Request, res: Response) => {
    try {
      const ai = getGeminiClient();
      const response = await withRetry(() =>
        ai.models.generateContent({
          model: MODEL_NAME,
          contents:
            "Berikan 1 ayat Alkitab harian yang menguatkan (termasuk referensi) dan renungan singkat (max 3 kalimat) dalam bahasa Indonesia.",
          config: {
            responseMimeType: "application/json",
            responseSchema: {
              type: Type.OBJECT,
              properties: {
                verse: { type: Type.STRING },
                reference: { type: Type.STRING },
                devotional: { type: Type.STRING },
              },
              required: ["verse", "reference", "devotional"],
            },
          },
        })
      );

      const text = response.text?.trim();
      if (!text) {
        throw new Error("Respons kosong dari layanan AI.");
      }

      const data = JSON.parse(text);
      if (!data?.verse || !data?.reference || !data?.devotional) {
        throw new Error("Format ayat harian tidak valid.");
      }

      res.json(data);
    } catch (err: unknown) {
      console.error("Error generating daily verse:", err);
      sendApiError(res, err, "Gagal memuat renungan harian.");
    }
  });

  app.use("/api", (_req: Request, res: Response) => {
    res.status(404).json({ error: "API route not found" });
  });

  const isProd = process.env.NODE_ENV === "production";
  const distPath = path.resolve(import.meta.dirname, "dist");

  if (!isProd) {
    try {
      const { createServer: createViteServer } = await import("vite");
      const vite = await createViteServer({
        server: { middlewareMode: true },
        appType: "spa",
      });
      app.use(vite.middlewares);
    } catch {
      if (fs.existsSync(distPath)) {
        app.use(express.static(distPath));
        app.use((_req: Request, res: Response) => {
          res.sendFile(path.join(distPath, "index.html"));
        });
      }
    }
  } else {
    app.use(express.static(distPath));
    app.use((_req: Request, res: Response) => {
      res.sendFile(path.join(distPath, "index.html"));
    });
  }

  const port = Number(process.env.PORT) || 3000;
  app.listen(port, "0.0.0.0", () => {
    console.log(`Server running on http://0.0.0.0:${port}`);
  });
}

startServer().catch((err) => {
  console.error("Failed to start server:", err);
  process.exit(1);
});
