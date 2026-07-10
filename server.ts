import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import { createServer as createViteServer } from 'vite';

// ESM path helpers
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const PORT = 3000;

  app.use(express.json());

  // 1. API Endpoints
  app.get('/api/health', (req, res) => {
    res.json({ status: 'ok', time: new Date().toISOString() });
  });

  // Mock server API to record leaderboards
  app.get('/api/leaderboards', (req, res) => {
    res.json({
      status: 'success',
      data: [
        { rank: 1, username: "SummitChampion", bestScore: 24800, highestAltitude: 720 },
        { rank: 2, username: "SkyHigh", bestScore: 21000, highestAltitude: 680 },
        { rank: 3, username: "SlingKing", bestScore: 19400, highestAltitude: 640 }
      ]
    });
  });

  // 2. Vite integration as middleware
  if (process.env.NODE_ENV !== 'production') {
    console.log('Running Express in Development mode via Vite middleware...');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    console.log('Running Express in Production mode serving built assets...');
    const distPath = path.join(__dirname, 'dist');
    app.use(express.static(distPath));
    app.get('*all', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Express server running on http://0.0.0.0:${PORT}`);
  });
}

startServer().catch((err) => {
  console.error('Failed to start full-stack server:', err);
});
