import express from 'express';
import fs from 'fs';
import path from 'path';
import {fileURLToPath} from 'url';
import {createServer as createViteServer} from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

async function startServer() {
  const app = express();
  const port = Number(process.env.PORT) || 3000;

  const sendZip = (_req: express.Request, res: express.Response) => {
    const filePath = path.resolve(__dirname, 'my-love-website.zip');
    if (!fs.existsSync(filePath)) {
      res.status(404).send('Package not found.');
      return;
    }
    res.setHeader('Cache-Control', 'no-store');
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('Content-Type', 'application/zip');
    res.download(filePath, 'my-love-website.zip');
  };

  app.get('/download/my-love-website.zip', sendZip);
  app.get('/my-love-website.zip', sendZip);

  app.get('/download/index.html', (_req, res) => {
    const filePath = path.resolve(__dirname, 'my-love-website', 'index.html');
    if (!fs.existsSync(filePath)) {
      res.status(404).send('index.html not found.');
      return;
    }
    res.download(filePath, 'index.html');
  });

  app.get('/download/standalone.html', (_req, res) => {
    const filePath = path.resolve(__dirname, 'angelah-birthday.html');
    if (!fs.existsSync(filePath)) {
      res.status(404).send('Standalone HTML not found.');
      return;
    }
    res.download(filePath, 'angelah-birthday.html');
  });

  app.get('/download', (_req, res) => {
    res.setHeader('Content-Type', 'text/html; charset=utf-8');
    res.send(`<!doctype html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Download Hosting Package</title>
  <style>
    body { font-family: system-ui, sans-serif; background: #080708; color: #F5EFEA; margin: 0; padding: 24px; display: flex; min-height: 100vh; align-items: center; justify-content: center; }
    .card { max-width: 440px; width: 100%; background: #120F10; border: 1px solid rgba(245,239,234,0.14); border-radius: 20px; padding: 24px; }
    h1 { font-size: 20px; margin: 0 0 8px; }
    p { font-size: 14px; color: rgba(245,239,234,0.72); line-height: 1.5; margin: 0 0 20px; }
    a.btn { display: block; text-align: center; text-decoration: none; padding: 14px 16px; border-radius: 12px; font-weight: 700; font-size: 14px; margin-bottom: 12px; }
    a.primary { background: #D8A48F; color: #080708; }
    a.secondary { background: #1c1618; color: #F5EFEA; border: 1px solid rgba(245,239,234,0.18); }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hosting Package Ready</h1>
    <p>Tap below to download the Cloudflare Pages ZIP package or the inspection HTML files directly to your device.</p>
    <a class="btn primary" href="/download/my-love-website.zip" download="my-love-website.zip">Download my-love-website.zip (8.8 MB)</a>
    <a class="btn secondary" href="/download/index.html" download="index.html">Download Portable index.html</a>
    <a class="btn secondary" href="/download/standalone.html" download="angelah-birthday.html">Download Standalone Single-File HTML (13 MB)</a>
  </div>
</body>
</html>`);
  });

  if (process.env.NODE_ENV === 'production') {
    app.use(express.static(path.resolve(__dirname, 'dist')));
    app.get('*', (_req, res) => {
      res.sendFile(path.resolve(__dirname, 'dist', 'index.html'));
    });
  } else {
    const vite = await createViteServer({
      server: {middlewareMode: true},
      appType: 'spa',
    });
    app.use(vite.middlewares);
  }

  app.listen(port, '0.0.0.0', () => {
    console.log(`Server listening on http://0.0.0.0:${port}`);
  });
}

startServer();
