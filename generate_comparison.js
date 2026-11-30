const fs = require('fs');
const { execSync } = require('child_process');

const paths = JSON.parse(fs.readFileSync('seal_paths.json', 'utf8'));

function generateSvg(letters, fontStyle, waxType = 'ivory') {
  const isGold = waxType === 'gold';
  
  const baseGrad = isGold ? `
    <radialGradient id="baseGrad_${waxType}" cx="42%" cy="38%" r="58%">
      <stop offset="0%" stop-color="#fdf4d1"/>
      <stop offset="35%" stop-color="#dfb76c"/>
      <stop offset="70%" stop-color="#b88d3d"/>
      <stop offset="100%" stop-color="#8a611c"/>
    </radialGradient>
    <radialGradient id="basinGrad_${waxType}" cx="48%" cy="46%" r="52%">
      <stop offset="0%" stop-color="#fff8dc"/>
      <stop offset="55%" stop-color="#d4aa58"/>
      <stop offset="85%" stop-color="#ad8230"/>
      <stop offset="100%" stop-color="#7e5414"/>
    </radialGradient>
    <linearGradient id="textGrad_${waxType}" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#5a3d0f"/>
      <stop offset="50%" stop-color="#3d2807"/>
      <stop offset="100%" stop-color="#241703"/>
    </linearGradient>
  ` : `
    <radialGradient id="baseGrad_${waxType}" cx="42%" cy="38%" r="58%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="25%" stop-color="#fbf7ef"/>
      <stop offset="60%" stop-color="#f1e5d3"/>
      <stop offset="85%" stop-color="#e2cfb6"/>
      <stop offset="100%" stop-color="#cca885"/>
    </radialGradient>
    <radialGradient id="basinGrad_${waxType}" cx="48%" cy="46%" r="52%">
      <stop offset="0%" stop-color="#ffffff"/>
      <stop offset="35%" stop-color="#fcf9f2"/>
      <stop offset="70%" stop-color="#f3e8d7"/>
      <stop offset="100%" stop-color="#dec9b0"/>
    </radialGradient>
    <linearGradient id="textGrad_${waxType}" x1="15%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#b08d4a"/>
      <stop offset="30%" stop-color="#8a6423"/>
      <stop offset="70%" stop-color="#b89352"/>
      <stop offset="100%" stop-color="#724d15"/>
    </linearGradient>
  `;

  return `
    <defs>
      ${baseGrad}
      
      <!-- Realistic Organic Wax Highlights & Lowlights -->
      <linearGradient id="rimShine" x1="15%" y1="10%" x2="85%" y2="90%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
        <stop offset="30%" stop-color="#ffffff" stop-opacity="0.2"/>
        <stop offset="70%" stop-color="#855f32" stop-opacity="0.3"/>
        <stop offset="100%" stop-color="#553a18" stop-opacity="0.8"/>
      </linearGradient>

      <!-- Soft Realistic Wax Drop Shadow -->
      <filter id="waxShadow_${waxType}" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#120c04" flood-opacity="0.45"/>
        <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#2a1a08" flood-opacity="0.25"/>
      </filter>

      <!-- Inner Basin Depth / Emboss Filter -->
      <filter id="basinDepression_${waxType}" x="-15%" y="-15%" width="130%" height="130%">
        <feDropShadow dx="-2" dy="-2" stdDeviation="4" flood-color="#ffffff" flood-opacity="${isGold ? '0.6' : '0.9'}"/>
        <feDropShadow dx="3" dy="5" stdDeviation="5" flood-color="#5a3d1b" flood-opacity="0.35"/>
      </filter>

      <!-- Debossed Stamp Filter for Calligraphy Text -->
      <filter id="deboss_${waxType}">
        <feDropShadow dx="1.5" dy="2" stdDeviation="1" flood-color="#ffffff" flood-opacity="${isGold ? '0.7' : '0.95'}"/>
        <feDropShadow dx="-1" dy="-1.5" stdDeviation="1.2" flood-color="#4a3010" flood-opacity="0.6"/>
      </filter>
    </defs>

    <!-- 1. Outer Poured Wax Lip with Natural Organic Lobes -->
    <path d="${paths.outerPath}" fill="url(#baseGrad_${waxType})" filter="url(#waxShadow_${waxType})"/>
    <path d="${paths.outerPath}" fill="url(#rimShine)" opacity="0.65"/>

    <!-- 2. Pressed Inner Basin -->
    <path d="${paths.innerPath}" fill="url(#basinGrad_${waxType})" filter="url(#basinDepression_${waxType})"/>
    <path d="${paths.innerPath}" stroke="url(#rimShine)" stroke-width="2.5" fill="none" opacity="0.5"/>

    <!-- 3. Delicate Script Calligraphy in center -->
    <g filter="url(#deboss_${waxType})">
      ${letters}
    </g>
  `;
}

// Generate HTML with 4 options
const opt1Letters = `
  <text x="300" y="325" 
        text-anchor="middle" 
        font-family="'Great Vibes', 'Kunstler Script', 'Vivaldi', cursive" 
        font-size="130" 
        font-style="italic" 
        fill="url(#textGrad_ivory)"
        letter-spacing="2">
    S <tspan font-size="90" font-family="'Great Vibes', cursive" dy="-6">&amp;</tspan><tspan dy="6" font-size="130"> M</tspan>
  </text>
`;

const opt2Letters = `
  <text x="300" y="330" 
        text-anchor="middle" 
        font-family="'Kunstler Script', 'Vivaldi', 'Great Vibes', cursive" 
        font-size="160" 
        font-style="italic" 
        fill="url(#textGrad_ivory)"
        letter-spacing="6">
    S&amp;M
  </text>
`;

const opt3Letters = `
  <text x="300" y="332" 
        text-anchor="middle" 
        font-family="'Vivaldi', 'Kunstler Script', 'Great Vibes', cursive" 
        font-size="135" 
        font-style="italic" 
        fill="url(#textGrad_ivory)"
        letter-spacing="4">
    SM
  </text>
`;

const opt4Letters = `
  <text x="300" y="325" 
        text-anchor="middle" 
        font-family="'Great Vibes', 'Kunstler Script', 'Vivaldi', cursive" 
        font-size="130" 
        font-style="italic" 
        fill="url(#textGrad_gold)"
        letter-spacing="2">
    S <tspan font-size="90" font-family="'Great Vibes', cursive" dy="-6">&amp;</tspan><tspan dy="6" font-size="130"> M</tspan>
  </text>
`;

const fullHtml = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Great+Vibes&family=Alex+Brush&family=Pinyon+Script&display=swap" rel="stylesheet">
<style>
  body {
    margin: 0;
    padding: 20px;
    background: #182216; /* Sage/velvet dark background */
    display: flex;
    flex-direction: column;
    align-items: center;
    gap: 20px;
    font-family: sans-serif;
  }
  .grid {
    display: grid;
    grid-template-columns: repeat(2, 380px);
    gap: 20px;
  }
  .card {
    background: #233020;
    border: 1px solid rgba(197,160,89,0.3);
    border-radius: 20px;
    padding: 20px;
    text-align: center;
    color: #e6dfd1;
  }
  .card h3 {
    margin: 0 0 10px;
    font-size: 16px;
    letter-spacing: 2px;
    color: #c5a059;
  }
  svg {
    width: 320px;
    height: 320px;
  }
</style>
</head>
<body>
  <div class="grid">
    <div class="card">
      <h3>OPTION 1: IVORY WAX "S & M" (MATCHES PHOTO)</h3>
      <svg viewBox="0 0 600 600">${generateSvg(opt1Letters, '', 'ivory')}</svg>
    </div>
    <div class="card">
      <h3>OPTION 2: IVORY WAX "S&M" FLOURISHED</h3>
      <svg viewBox="0 0 600 600">${generateSvg(opt2Letters, '', 'ivory')}</svg>
    </div>
    <div class="card">
      <h3>OPTION 3: IVORY WAX "SM" MONOGRAM</h3>
      <svg viewBox="0 0 600 600">${generateSvg(opt3Letters, '', 'ivory')}</svg>
    </div>
    <div class="card">
      <h3>OPTION 4: ANTIQUE GOLD WAX "S & M"</h3>
      <svg viewBox="0 0 600 600">${generateSvg(opt4Letters, '', 'gold')}</svg>
    </div>
  </div>
</body>
</html>`;

fs.writeFileSync('compare_seals.html', fullHtml);

// Also generate single transparent standalone SVG for Option 1 (and Option 3)
const standaloneOpt1 = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" rel="stylesheet">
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
    ${generateSvg(opt1Letters, '', 'ivory')}
  </svg>
</body>
</html>`;

fs.writeFileSync('seal_opt1_ivory.html', standaloneOpt1);

const standaloneOpt3 = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Great+Vibes&display=swap" rel="stylesheet">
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
    ${generateSvg(opt3Letters, '', 'ivory')}
  </svg>
</body>
</html>`;

fs.writeFileSync('seal_opt3_sm.html', standaloneOpt3);

console.log('Saved comparison and standalone HTML files!');
