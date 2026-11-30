const fs = require('fs');
const { execSync } = require('child_process');

const paths = JSON.parse(fs.readFileSync('seal_paths.json', 'utf8'));

// Test different fonts and positions for S & M
const fonts = [
  { name: 'Alex Brush', family: "'Alex Brush', cursive" },
  { name: 'Pinyon Script', family: "'Pinyon Script', cursive" },
  { name: 'Great Vibes', family: "'Great Vibes', cursive" },
  { name: 'Allura', family: "'Allura', cursive" },
  { name: 'Kunstler Script', family: "'Kunstler Script', cursive" },
  { name: 'Edwardian', family: "'Edwardian Script ITC', 'Kunstler Script', cursive" }
];

let cardsHtml = '';

fonts.forEach((f, idx) => {
  cardsHtml += `
    <div class="card">
      <h4>${f.name} (Diagonal S & M)</h4>
      <svg viewBox="0 0 600 600">
        <defs>
          <radialGradient id="ivoryBase_${idx}" cx="44%" cy="40%" r="58%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="25%" stop-color="#fdf9f2"/>
            <stop offset="65%" stop-color="#f3e6d3"/>
            <stop offset="88%" stop-color="#e2cdb3"/>
            <stop offset="100%" stop-color="#cba885"/>
          </radialGradient>
          <radialGradient id="basinGrad_${idx}" cx="46%" cy="44%" r="52%">
            <stop offset="0%" stop-color="#ffffff"/>
            <stop offset="35%" stop-color="#fcf8f0"/>
            <stop offset="70%" stop-color="#f4e8d6"/>
            <stop offset="100%" stop-color="#ddc8ae"/>
          </radialGradient>
          <linearGradient id="textGrad_${idx}" x1="20%" y1="20%" x2="80%" y2="80%">
            <stop offset="0%" stop-color="#9a753d"/>
            <stop offset="35%" stop-color="#765220"/>
            <stop offset="70%" stop-color="#9a753d"/>
            <stop offset="100%" stop-color="#644214"/>
          </linearGradient>

          <filter id="shadow_${idx}" x="-20%" y="-20%" width="145%" height="145%">
            <feDropShadow dx="0" dy="14" stdDeviation="16" flood-color="#120c04" flood-opacity="0.38"/>
            <feDropShadow dx="0" dy="4" stdDeviation="5" flood-color="#2a1a08" flood-opacity="0.22"/>
          </filter>
          <filter id="deboss_${idx}">
            <feDropShadow dx="1" dy="1.5" stdDeviation="0.8" flood-color="#ffffff" flood-opacity="0.95"/>
            <feDropShadow dx="-0.8" dy="-1" stdDeviation="0.8" flood-color="#553916" flood-opacity="0.55"/>
          </filter>
        </defs>

        <!-- Outer Melted Wax Seal -->
        <path d="${paths.outerPath}" fill="url(#ivoryBase_${idx})" filter="url(#shadow_${idx})"/>
        
        <!-- Stamped Circular Groove Ring (like in reference photo) -->
        <circle cx="300" cy="300" r="172" fill="url(#basinGrad_${idx})" stroke="#eddac2" stroke-width="1.5"/>
        <circle cx="300" cy="300" r="175" fill="none" stroke="rgba(255,255,255,0.8)" stroke-width="2"/>
        <circle cx="300" cy="300" r="169" fill="none" stroke="rgba(120,85,45,0.22)" stroke-width="1.5"/>

        <!-- Letters: S (upper left), & (center), M (lower right) -->
        <g filter="url(#deboss_${idx})" fill="url(#textGrad_${idx})">
          <text x="250" y="295" text-anchor="middle" font-family="${f.family}" font-size="118" font-style="italic">S</text>
          <text x="298" y="322" text-anchor="middle" font-family="${f.family}" font-size="62" font-style="italic">&amp;</text>
          <text x="345" y="365" text-anchor="middle" font-family="${f.family}" font-size="118" font-style="italic">M</text>
        </g>
      </svg>
    </div>
  `;
});

const html = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Allura&family=Great+Vibes&family=Pinyon+Script&display=swap" rel="stylesheet">
<style>
  body {
    margin: 0; padding: 25px;
    background: #2b1f1a;
    display: grid;
    grid-template-columns: repeat(3, 300px);
    gap: 20px;
    justify-content: center;
    font-family: sans-serif;
  }
  .card {
    background: #38271e;
    border-radius: 16px;
    padding: 15px;
    text-align: center;
    color: #dfceb7;
  }
  h4 { margin: 0 0 10px; font-size: 13px; letter-spacing: 1px; color: #d8b884; }
  svg { width: 260px; height: 260px; }
</style>
</head>
<body>
  ${cardsHtml}
</body>
</html>`;

fs.writeFileSync('test_stepped_fonts.html', html);

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
execSync(`"${chrome}" --headless=new --no-sandbox --disable-gpu --run-all-compositor-stages-before-draw --virtual-time-budget=2000 --screenshot="C:\\Users\\prasa\\OneDrive\\Desktop\\invitation\\assets\\test_stepped_fonts.png" --window-size=960,700 "file:///C:/Users/prasa/OneDrive/Desktop/invitation/test_stepped_fonts.html"`, { stdio: 'inherit' });

console.log('Rendered test_stepped_fonts.png!');
