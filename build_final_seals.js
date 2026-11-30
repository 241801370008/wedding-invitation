const fs = require('fs');
const { execSync } = require('child_process');

const paths = JSON.parse(fs.readFileSync('seal_paths.json', 'utf8'));

// Generate refined Kunstler Script S & M (and SM)
function createSealSvg(content, id) {
  return `
    <defs>
      <!-- Base Ivory Wax Gradient -->
      <radialGradient id="ivoryBase_${id}" cx="44%" cy="40%" r="58%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="25%" stop-color="#fdf9f2"/>
        <stop offset="65%" stop-color="#f2e5d2"/>
        <stop offset="88%" stop-color="#e0ccb2"/>
        <stop offset="100%" stop-color="#c6a37e"/>
      </radialGradient>

      <!-- Inner Stamped Basin Wax Gradient -->
      <radialGradient id="basinGrad_${id}" cx="46%" cy="44%" r="52%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="35%" stop-color="#fcf8f0"/>
        <stop offset="70%" stop-color="#f4e8d6"/>
        <stop offset="100%" stop-color="#dcceb4"/>
      </radialGradient>

      <!-- Soft Metallic Bronze / Gold Engraved Text Gradient -->
      <linearGradient id="engraveGrad_${id}" x1="20%" y1="15%" x2="80%" y2="85%">
        <stop offset="0%" stop-color="#8a6733"/>
        <stop offset="30%" stop-color="#6e4f20"/>
        <stop offset="70%" stop-color="#93723c"/>
        <stop offset="100%" stop-color="#553a12"/>
      </linearGradient>

      <!-- Rim Lighting on Melted Edge -->
      <linearGradient id="rimShine_${id}" x1="20%" y1="10%" x2="80%" y2="90%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
        <stop offset="25%" stop-color="#ffffff" stop-opacity="0.2"/>
        <stop offset="75%" stop-color="#8c683b" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="#5a3d1b" stop-opacity="0.75"/>
      </linearGradient>

      <!-- Natural Wax Cast Shadow -->
      <filter id="waxShadow_${id}" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#140d05" flood-opacity="0.36"/>
        <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#2c1a07" flood-opacity="0.22"/>
      </filter>

      <!-- Stamped Bevel / Deboss Filter for Letters -->
      <filter id="debossFilter_${id}">
        <feDropShadow dx="1.2" dy="1.6" stdDeviation="0.6" flood-color="#ffffff" flood-opacity="0.95"/>
        <feDropShadow dx="-0.8" dy="-1" stdDeviation="0.8" flood-color="#462c0c" flood-opacity="0.65"/>
      </filter>
    </defs>

    <!-- 1. Outer Poured Wax Lip with Natural Organic Lobes -->
    <path d="${paths.outerPath}" fill="url(#ivoryBase_${id})" filter="url(#waxShadow_${id})"/>
    <path d="${paths.outerPath}" fill="url(#rimShine_${id})" opacity="0.65"/>

    <!-- 2. Stamped Inner Circular Groove (matching user reference) -->
    <circle cx="300" cy="300" r="174" fill="url(#basinGrad_${id})"/>
    <circle cx="300" cy="300" r="175" fill="none" stroke="rgba(255,255,255,0.9)" stroke-width="2.5"/>
    <circle cx="300" cy="300" r="172" fill="none" stroke="rgba(100,70,35,0.3)" stroke-width="1.8"/>

    <!-- 3. Engraved Calligraphy -->
    <g filter="url(#debossFilter_${id})" fill="url(#engraveGrad_${id})">
      ${content}
    </g>
  `;
}

// Option A: Diagonal S & M (Exact replica of user's G & F)
const optA = `
  <text x="242" y="285" text-anchor="middle" font-family="'Kunstler Script', cursive" font-size="160" font-style="italic">S</text>
  <text x="300" y="318" text-anchor="middle" font-family="'Kunstler Script', cursive" font-size="78" font-style="italic">&amp;</text>
  <text x="352" y="375" text-anchor="middle" font-family="'Kunstler Script', cursive" font-size="160" font-style="italic">M</text>
`;

// Option B: Intertwined SM Monogram (Kunstler Script)
const optB = `
  <text x="265" y="335" text-anchor="middle" font-family="'Kunstler Script', cursive" font-size="190" font-style="italic">S</text>
  <text x="335" y="335" text-anchor="middle" font-family="'Kunstler Script', cursive" font-size="190" font-style="italic">M</text>
`;

// Option C: Diagonal S & M (Edwardian Script)
const optC = `
  <text x="240" y="280" text-anchor="middle" font-family="'Edwardian Script ITC', 'Kunstler Script', cursive" font-size="155" font-style="italic">S</text>
  <text x="298" y="315" text-anchor="middle" font-family="'Edwardian Script ITC', 'Kunstler Script', cursive" font-size="80" font-style="italic">&amp;</text>
  <text x="350" y="372" text-anchor="middle" font-family="'Edwardian Script ITC', 'Kunstler Script', cursive" font-size="155" font-style="italic">M</text>
`;

// Option D: Pure Clean SM Intertwined (Edwardian Script)
const optD = `
  <text x="270" y="338" text-anchor="middle" font-family="'Edwardian Script ITC', 'Kunstler Script', cursive" font-size="180" font-style="italic">S</text>
  <text x="330" y="338" text-anchor="middle" font-family="'Edwardian Script ITC', 'Kunstler Script', cursive" font-size="180" font-style="italic">M</text>
`;

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  body {
    margin: 0; padding: 30px;
    background: #182216;
    display: grid;
    grid-template-columns: repeat(2, 380px);
    gap: 30px;
    justify-content: center;
    font-family: sans-serif;
  }
  .card {
    background: #243322;
    border: 1px solid rgba(197,160,89,0.3);
    border-radius: 20px;
    padding: 20px;
    text-align: center;
    color: #e6dfd1;
  }
  h3 { margin: 0 0 15px; font-size: 15px; letter-spacing: 2px; color: #d8b884; }
  svg { width: 320px; height: 320px; }
</style>
</head>
<body>
  <div class="card">
    <h3>A. KUNSTLER: S & M (EXACT MATCH TO PHOTO)</h3>
    <svg viewBox="0 0 600 600">${createSealSvg(optA, 'a')}</svg>
  </div>
  <div class="card">
    <h3>B. KUNSTLER: SM MONOGRAM</h3>
    <svg viewBox="0 0 600 600">${createSealSvg(optB, 'b')}</svg>
  </div>
  <div class="card">
    <h3>C. EDWARDIAN: S & M</h3>
    <svg viewBox="0 0 600 600">${createSealSvg(optC, 'c')}</svg>
  </div>
  <div class="card">
    <h3>D. EDWARDIAN: SM INTERTWINED</h3>
    <svg viewBox="0 0 600 600">${createSealSvg(optD, 'd')}</svg>
  </div>
</body>
</html>`;

fs.writeFileSync('test_final_options.html', html);

// Render standalone transparent PNG for Option A (the exact match to user photo)
const standaloneA = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  body {
    margin: 0; padding: 0;
    width: 600px; height: 600px;
    background: transparent;
    display: flex; align-items: center; justify-content: center;
  }
  svg { width: 560px; height: 560px; }
</style>
</head>
<body>
  <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
    ${createSealSvg(optA, 'final')}
  </svg>
</body>
</html>`;

fs.writeFileSync('standalone_seal_a.html', standaloneA);

// Render standalone transparent PNG for Option B (SM pure initials)
const standaloneB = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  body {
    margin: 0; padding: 0;
    width: 600px; height: 600px;
    background: transparent;
    display: flex; align-items: center; justify-content: center;
  }
  svg { width: 560px; height: 560px; }
</style>
</head>
<body>
  <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
    ${createSealSvg(optB, 'final_b')}
  </svg>
</body>
</html>`;

fs.writeFileSync('standalone_seal_b.html', standaloneB);

console.log('Saved HTML files!');

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const path = require('path');

function render(htmlFile, outPng, w = 600, h = 600, bg = '00000000') {
  const url = `file:///${path.resolve(__dirname, htmlFile).replace(/\\/g, '/')}`;
  const outPath = path.resolve(__dirname, 'assets', outPng);
  const cmd = `"${chrome}" --headless=new --no-sandbox --disable-gpu --run-all-compositor-stages-before-draw --virtual-time-budget=2000 --screenshot="${outPath}" --window-size=${w},${h} --default-background-color=${bg} "${url}"`;
  console.log('Rendering', outPng, '...');
  execSync(cmd, { stdio: 'inherit' });
}

render('test_final_options.html', 'compare_final_options.png', 820, 880, 'ffffffff');
render('standalone_seal_a.html', 'sm_wax_seal_simple_a.png', 600, 600, '00000000');
render('standalone_seal_b.html', 'sm_wax_seal_simple_b.png', 600, 600, '00000000');

console.log('All final options rendered!');
