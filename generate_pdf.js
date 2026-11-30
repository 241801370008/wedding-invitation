const http = require('http');
const fs = require('fs');
const path = require('path');
const { spawn } = require('child_process');

const PORT = 8089;
const CHROME_PATH = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const WORKDIR = __dirname;

const mimeTypes = {
  '.html': 'text/html; charset=utf-8',
  '.css': 'text/css; charset=utf-8',
  '.js': 'text/javascript; charset=utf-8',
  '.png': 'image/png',
  '.jpg': 'image/jpeg',
  '.jpeg': 'image/jpeg',
  '.svg': 'image/svg+xml'
};

const server = http.createServer((req, res) => {
  let reqPath = decodeURI(req.url.split('?')[0]);
  if (reqPath === '/') reqPath = '/invitation_pdf.html';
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
  console.log(`Server for PDF running on port ${PORT}`);

  const tmpDir = path.join(WORKDIR, '.chrome_tmp_pdf');
  if (fs.existsSync(tmpDir)) {
    try { fs.rmSync(tmpDir, { recursive: true, force: true }); } catch (e) {}
  }

  const chromeProc = spawn(CHROME_PATH, [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--remote-debugging-port=9223',
    `--user-data-dir=${tmpDir}`,
    `http://localhost:${PORT}/invitation_pdf.html`
  ]);

  await new Promise(r => setTimeout(r, 2500));

  try {
    const listRes = await fetch('http://localhost:9223/json/list');
    const tabs = await listRes.json();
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
    console.log('Connected to Chrome DevTools for PDF printing');

    await send('Page.enable');
    // Wait for web fonts & images to render cleanly
    await new Promise(r => setTimeout(r, 2000));

    console.log('Printing to PDF...');
    const pdfRes = await send('Page.printToPDF', {
      printBackground: true,
      paperWidth: 8.27, // A4 width in inches
      paperHeight: 11.69, // A4 height in inches
      marginTop: 0,
      marginBottom: 0,
      marginLeft: 0,
      marginRight: 0,
      preferCSSPageSize: true
    });

    if (pdfRes.result && pdfRes.result.data) {
      const pdfBuffer = Buffer.from(pdfRes.result.data, 'base64');
      const outPath = path.join(WORKDIR, 'Munna_Shreya_Wedding_Invitation.pdf');
      fs.writeFileSync(outPath, pdfBuffer);
      console.log(`SUCCESS: PDF saved to ${outPath} (${pdfBuffer.length} bytes)`);
    } else {
      console.error('Failed to get PDF data from Chrome CDP:', pdfRes);
    }

    ws.close();
  } catch (err) {
    console.error('Error during PDF generation:', err);
  } finally {
    try { chromeProc.kill(); } catch (e) {}
    server.close();
    process.exit(0);
  }
});
