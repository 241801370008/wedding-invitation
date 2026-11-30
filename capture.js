const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 8080;
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const WORKDIR = __dirname;

// 1. Create simple HTTP server for local files
const mimeTypes = {
  '.html': 'text/html',
  '.css': 'text/css',
  '.js': 'text/javascript',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.mp3': 'audio/mpeg',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURI(req.url.split('?')[0]);
  if (reqPath === '/') reqPath = '/index.html';
  const filePath = path.join(WORKDIR, reqPath);

  if (!fs.existsSync(filePath)) {
    res.writeHead(404);
    res.end('Not found');
    return;
  }

  const ext = path.extname(filePath).toLowerCase();
  const contentType = mimeTypes[ext] || 'application/octet-stream';
  res.writeHead(200, { 'Content-Type': contentType, 'Access-Control-Allow-Origin': '*' });
  fs.createReadStream(filePath).pipe(res);
});

server.listen(PORT, async () => {
  console.log(`HTTP Server running at http://localhost:${PORT}`);

  // 2. Launch Chrome with remote debugging
  const tmpDir = path.join(WORKDIR, '.chrome_profile');
  if (fs.existsSync(tmpDir)) {
    fs.rmSync(tmpDir, { recursive: true, force: true });
  }

  const chromeProc = spawn(CHROME_PATH, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--remote-debugging-port=9222',
    `--user-data-dir=${tmpDir}`,
    '--window-size=420,860',
    `http://localhost:${PORT}/index.html`
  ]);

  // Wait for Chrome to start and expose debugger
  await new Promise(r => setTimeout(r, 2000));

  try {
    const listRes = await fetch('http://localhost:9222/json/list');
    const tabs = await listRes.json();
    console.log(`Found ${tabs.length} tabs`);
    const pageTab = tabs.find(t => t.type === 'page');
    if (!pageTab) throw new Error('No page tab found');

    const ws = new WebSocket(pageTab.webSocketDebuggerUrl);
    let id = 1;
    const pending = new Map();

    ws.onmessage = (msg) => {
      const data = JSON.parse(msg.data);
      if (data.id && pending.has(data.id)) {
        pending.get(data.id)(data);
        pending.delete(data.id);
      }
    };

    function send(method, params = {}) {
      return new Promise((resolve) => {
        const msgId = id++;
        pending.set(msgId, resolve);
        ws.send(JSON.stringify({ id: msgId, method, params }));
      });
    }

    await new Promise(r => ws.onopen = r);
    console.log('Connected to Chrome DevTools WebSocket');

    await send('Page.enable');
    await send('Runtime.enable');
    await send('DOM.enable');

    // Wait for fonts & images to load
    await new Promise(r => setTimeout(r, 1500));

    // Helper to capture screenshot
    async function capture(fileName) {
      const res = await send('Page.captureScreenshot', { format: 'png' });
      if (res.result && res.result.data) {
        fs.writeFileSync(path.join(WORKDIR, 'assets', fileName), Buffer.from(res.result.data, 'base64'));
        console.log(`Saved screenshot: ${fileName}`);
      }
    }

    // Helper to evaluate script
    async function evaluate(expression) {
      return await send('Runtime.evaluate', { expression, awaitPromise: true });
    }

    // 1. Capture cover
    await capture('preview_cover.png');

    // 2. Click to open invitation
    console.log('Triggering invitation open...');
    await evaluate(`document.getElementById('openSealBtn').click()`);
    await new Promise(r => setTimeout(r, 1600));
    await capture('preview_hero.png');

    // 3. Scroll to welcome & scratch
    await evaluate(`document.querySelector('.section-scratch').scrollIntoView({ behavior: 'instant' })`);
    await new Promise(r => setTimeout(r, 600));
    await capture('preview_scratch_covered.png');

    // Scratch the heart
    await evaluate(`
      const canvas = document.getElementById('scratchCanvas');
      const ctx = canvas.getContext('2d');
      ctx.globalCompositeOperation = 'destination-out';
      ctx.beginPath();
      ctx.arc(150, 140, 70, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(120, 110, 50, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(180, 110, 50, 0, Math.PI * 2);
      ctx.fill();
    `);
    await new Promise(r => setTimeout(r, 600));
    await capture('preview_scratch_revealed.png');

    // 4. Scroll to countdown & timeline
    await evaluate(`document.querySelector('.section-timeline').scrollIntoView({ behavior: 'instant' })`);
    await new Promise(r => setTimeout(r, 600));
    await capture('preview_timeline.png');

    // 5. Scroll to venue
    await evaluate(`document.querySelector('.section-venue').scrollIntoView({ behavior: 'instant' })`);
    await new Promise(r => setTimeout(r, 600));
    await capture('preview_venue.png');

    // 6. Scroll to dresscode & RSVP
    await evaluate(`document.querySelector('.section-rsvp').scrollIntoView({ behavior: 'instant' })`);
    await new Promise(r => setTimeout(r, 600));
    await capture('preview_rsvp.png');

    console.log('All screenshots captured successfully!');
    ws.close();
  } catch (e) {
    console.error('Error during capture:', e);
  } finally {
    chromeProc.kill();
    server.close();
    process.exit(0);
  }
});
