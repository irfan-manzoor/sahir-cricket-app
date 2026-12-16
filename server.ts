import 'dotenv/config';
import express from 'express';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

function resolveServerPort(): number {
  const args = process.argv.slice(2);
  for (let i = 0; i < args.length; i++) {
    const arg = args[i];
    if (arg === '--port' && args[i + 1]) {
      const parsed = Number(args[i + 1]);
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    } else if (arg.startsWith('--port=')) {
      const parsed = Number(arg.slice('--port='.length));
      if (Number.isFinite(parsed) && parsed > 0) return parsed;
    }
  }
  const envPort = Number(process.env.PORT);
  if (Number.isFinite(envPort) && envPort > 0) return envPort;
  return 3000;
}

const PORT = resolveServerPort();
const MODEL_NAME = 'gemini-4-hydrogen';

function getAiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY;
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') {
    return null;
  }
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function formatGeminiError(err: unknown): { status: number; message: string } {
  const msg = err instanceof Error ? err.message : String(err);
  if (msg.includes('API_KEY_INVALID') || msg.includes('400')) {
    return {
      status: 400,
      message: 'Gemini API key appears invalid. Please verify GEMINI_API_KEY in Settings > Secrets.',
    };
  }
  if (msg.includes('PERMISSION_DENIED') || msg.includes('403')) {
    return {
      status: 403,
      message: 'Gemini API permission denied. Please check your key in Settings > Secrets.',
    };
  }
  if (msg.includes('RESOURCE_EXHAUSTED') || msg.includes('429')) {
    return {
      status: 429,
      message: 'Gemini API quota exceeded. Please try again shortly or upgrade your key in Settings > Secrets.',
    };
  }
  return {
    status: 502,
    message: msg || 'Failed to reach Gemini API.',
  };
}

async function startServer() {
  const app = express();
  app.use(express.json({ limit: '1mb' }));

  app.get('/api/health', (_req, res) => {
    const ai = getAiClient();
    res.json({
      ok: true,
      aiConfigured: Boolean(ai),
      model: MODEL_NAME,
    });
  });

  app.post('/api/ai/commentary', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured. Add it in Settings > Secrets to enable AI broadcast commentary.',
      });
      return;
    }

    const body = req.body ?? {};
    if (!body.ballSummary || !body.battingTeam || !body.bowlingTeam) {
      res.status(400).json({ error: 'Missing required match delivery context.' });
      return;
    }

    try {
      const prompt = [
        'Generate one punchy live cricket TV broadcast commentary call for the delivery below.',
        'Strict grounding rules: Use ONLY the player names, scores, overs, and match facts provided here. Do not invent stats, records, or events.',
        JSON.stringify(body),
      ].join('\n');

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.LOW },
          systemInstruction:
            'You are an international cricket television broadcaster. Deliver vivid, concise, factual commentary (1–2 crisp sentences, max 35 words for the main line, plus a 2–5 word broadcast tag headline). Never invent numbers or players not in the JSON context.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              headline: {
                type: Type.STRING,
                description: 'Short 2-5 word broadcast cue (e.g., "MASSIVE MAXIMUM!", "TIMBER! HUGE BREAKTHROUGH").',
              },
              line: {
                type: Type.STRING,
                description: '1-2 crisp broadcast commentary sentences grounded strictly in the provided ball & match stats.',
              },
              momentType: {
                type: Type.STRING,
                description: 'Moment label: boundary, wicket, milestone, final_over, pressure, or standard.',
              },
            },
            required: ['headline', 'line', 'momentType'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  app.post('/api/ai/post-match', async (req, res) => {
    const ai = getAiClient();
    if (!ai) {
      res.status(503).json({
        error:
          'GEMINI_API_KEY is not configured. Add it in Settings > Secrets to generate AI match editorials.',
      });
      return;
    }

    const body = req.body ?? {};
    if (!body.title || !body.innings1) {
      res.status(400).json({ error: 'Missing required match scorecard summary.' });
      return;
    }

    try {
      const prompt = [
        'Write a crisp Post-Match Editorial Summary and select the Player of the Match from these verified match statistics.',
        'Strict grounding rules: Every figure, player name, and outcome MUST match the JSON payload below.',
        JSON.stringify(body),
      ].join('\n');

      const response = await ai.models.generateContent({
        model: MODEL_NAME,
        contents: prompt,
        config: {
          thinkingConfig: { thinkingLevel: ThinkingLevel.MEDIUM },
          systemInstruction:
            'You are a senior cricket journalist writing an authoritative post-match report. Produce a compelling headline, 2–3 tight editorial paragraphs, 3 decisive turning-point bullets, and one Player of the Match selection strictly grounded in the match statistics provided.',
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              headline: {
                type: Type.STRING,
                description: 'Punchy newspaper/broadcast headline summarizing the match outcome.',
              },
              summaryParagraphs: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '2-3 crisp editorial paragraphs covering both innings and the decisive phase.',
              },
              keyMoments: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description: '3 concise factual turning-point bullets from the match.',
              },
              playerOfTheMatch: {
                type: Type.OBJECT,
                properties: {
                  playerName: { type: Type.STRING },
                  teamShortCode: { type: Type.STRING },
                  performanceLine: {
                    type: Type.STRING,
                    description: 'Exact statistical line, e.g. "68* (39) & 2 catches".',
                  },
                  rationale: {
                    type: Type.STRING,
                    description: '1-2 sentences explaining why this player had the highest match impact.',
                  },
                },
                required: ['playerName', 'teamShortCode', 'performanceLine', 'rationale'],
              },
            },
            required: ['headline', 'summaryParagraphs', 'keyMoments', 'playerOfTheMatch'],
          },
        },
      });

      const parsed = JSON.parse((response.text ?? '{}').trim());
      res.json(parsed);
    } catch (err) {
      const formatted = formatGeminiError(err);
      res.status(formatted.status).json({ error: formatted.message });
    }
  });

  const isDev = process.env.NODE_ENV !== 'production';
  let viteInstance: { close: () => Promise<void>; middlewares: express.RequestHandler } | null = null;
  let viteReadyPromise: Promise<void> | null = null;

  if (isDev) {
    const hmrEnabled = process.env.DISABLE_HMR !== 'true';
    viteReadyPromise = (async () => {
      const { createServer } = await import('vite');
      const vite = await createServer({
        server: {
          middlewareMode: true,
          hmr: hmrEnabled,
          ws: hmrEnabled ? undefined : false,
        },
        appType: 'spa',
      });
      viteInstance = vite;
    })();

    app.use((req, res, next) => {
      if (viteInstance) {
        viteInstance.middlewares(req, res, next);
        return;
      }
      viteReadyPromise!
        .then(() => {
          if (viteInstance) {
            viteInstance.middlewares(req, res, next);
          } else {
            next();
          }
        })
        .catch(next);
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      const indexFile = path.join(distDir, 'index.html');
      if (fs.existsSync(indexFile)) {
        res.sendFile(indexFile);
      } else {
        res.status(404).send('Build output not found. Run npm run build.');
      }
    });
  }

  const httpServer = app.listen(PORT, '0.0.0.0', () => {
    console.log(`OverLog server running on http://0.0.0.0:${PORT}`);
  });

  if (viteReadyPromise) {
    viteReadyPromise.catch((err) => {
      console.error('Failed to initialize Vite dev middleware:', err);
      process.exit(1);
    });
  }

  let shuttingDown = false;
  const shutdown = async () => {
    if (shuttingDown) return;
    shuttingDown = true;
    try {
      if (viteInstance) {
        await viteInstance.close();
      }
    } catch {
      // Ignore close errors during shutdown
    }
    httpServer.close(() => {
      process.exit(0);
    });
    setTimeout(() => process.exit(0), 1500).unref();
  };

  process.on('SIGTERM', () => {
    void shutdown();
  });
  process.on('SIGINT', () => {
    void shutdown();
  });
}

startServer().catch((err) => {
  console.error('Fatal server startup error:', err);
  process.exit(1);
});
