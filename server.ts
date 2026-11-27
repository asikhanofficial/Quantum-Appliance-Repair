import express from 'express';
import fs from 'fs';
import path from 'path';

const app = express();
const PORT = 3000;
const STATIC_ROOT = path.resolve(process.cwd(), 'quantumappliancerepair');
const ZIP_PATH = path.resolve(process.cwd(), 'quantumappliancerepair-complete.zip');

// Direct download route for the complete website ZIP archive
app.get('/quantumappliancerepair-complete.zip', (_req, res) => {
  if (fs.existsSync(ZIP_PATH)) {
    res.download(ZIP_PATH, 'quantumappliancerepair-complete.zip');
  } else {
    res.status(404).send('ZIP archive not found.');
  }
});

// Clean URL & trailing-slash middleware matching .htaccess rules
app.use((req, res, next) => {
  const reqPath = req.path;

  if (reqPath === '/index.html') {
    return res.redirect(301, '/');
  }
  if (reqPath.endsWith('/index.html')) {
    return res.redirect(301, reqPath.slice(0, -'index.html'.length));
  }
  if (reqPath.endsWith('.html') && reqPath !== '/404.html') {
    const clean = reqPath.slice(0, -'.html'.length) + '/';
    const dirCandidate = path.join(STATIC_ROOT, clean, 'index.html');
    if (fs.existsSync(dirCandidate)) {
      return res.redirect(301, clean);
    }
  }

  // Enforce trailing slash on directory paths
  if (reqPath !== '/' && !reqPath.endsWith('/') && !path.extname(reqPath)) {
    const dirCandidate = path.join(STATIC_ROOT, reqPath, 'index.html');
    if (fs.existsSync(dirCandidate)) {
      return res.redirect(301, `${reqPath}/`);
    }
  }

  next();
});

app.use(express.static(STATIC_ROOT, { extensions: ['html'], redirect: false }));

// Custom 404 handler
app.use((_req, res) => {
  const notFoundPage = path.join(STATIC_ROOT, '404.html');
  if (fs.existsSync(notFoundPage)) {
    res.status(404).sendFile(notFoundPage);
  } else {
    res.status(404).send('404 Not Found');
  }
});

app.listen(PORT, '0.0.0.0', () => {
  console.log(`Quantum Appliance Repair static server running on http://0.0.0.0:${PORT}`);
});
