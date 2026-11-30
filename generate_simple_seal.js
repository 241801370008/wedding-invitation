const fs = require('fs');
const { execSync } = require('child_process');
const path = require('path');

const paths = JSON.parse(fs.readFileSync('seal_paths.json', 'utf8'));

// We will test 3 variations:
// 1. Warm Ivory Wax with Gold Calligraphy "S & M" (exact match to user photo)
// 2. Warm Antique Gold Wax with Tone-on-Tone Calligraphy "S & M"
// 3. Warm Ivory Wax with Intertwined "SM"

const htmlContent = `<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Alex+Brush&family=Great+Vibes&family=Playfair+Display:ital,wght@0,600;1,600&family=Pinyon+Script&display=swap" rel="stylesheet">
<style>
  body {
    margin: 0;
    padding: 0;
    width: 600px;
    height: 600px;
    background: transparent;
    display: flex;
    align-items: center;
    justify-content: center;
  }
  .seal-svg {
    width: 560px;
    height: 560px;
  }
</style>
</head>
<body>

<svg class="seal-svg" viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
  <defs>
    <!-- Organic Wax Shading Gradients -->
    <!-- Soft Ivory/Champagne Wax Base (like user's photo) -->
    <radialGradient id="ivoryBase" cx="45%" cy="40%" r="55%">
      <stop offset="0%" stop-color="#fffefb"/>
      <stop offset="35%" stop-color="#f7f0e3"/>
      <stop offset="70%" stop-color="#eddcc6"/>
      <stop offset="100%" stop-color="#dfcaaF"/>
    </radialGradient>

    <!-- Inner Recessed Wax Basin -->
    <radialGradient id="ivoryInnerBasin" cx="48%" cy="46%" r="52%">
      <stop offset="0%" stop-color="#fdfbf7"/>
      <stop offset="55%" stop-color="#f5ede0"/>
      <stop offset="85%" stop-color="#ebdcc8"/>
      <stop offset="100%" stop-color="#ddc6ad"/>
    </radialGradient>

    <!-- Raised Lip Highlight & Shadow Gradients -->
    <linearGradient id="rimLighting" x1="20%" y1="15%" x2="80%" y2="85%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.9"/>
      <stop offset="30%" stop-color="#fef8ee" stop-opacity="0.4"/>
      <stop offset="70%" stop-color="#cbb193" stop-opacity="0.4"/>
      <stop offset="100%" stop-color="#a4825e" stop-opacity="0.8"/>
    </linearGradient>

    <!-- Calligraphy Gold Stamp Gradient -->
    <linearGradient id="calligraphyGold" x1="15%" y1="15%" x2="85%" y2="85%">
      <stop offset="0%" stop-color="#a37c3f"/>
      <stop offset="25%" stop-color="#805b22"/>
      <stop offset="55%" stop-color="#b89354"/>
      <stop offset="80%" stop-color="#6d4c18"/>
      <stop offset="100%" stop-color="#8c682c"/>
    </linearGradient>

    <!-- Soft 3D Wax Drop Shadow -->
    <filter id="waxShadow" x="-20%" y="-20%" width="145%" height="145%">
      <feDropShadow dx="0" dy="16" stdDeviation="18" flood-color="#1e1408" flood-opacity="0.32"/>
      <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#3c2a12" flood-opacity="0.22"/>
    </filter>

    <!-- Inner Rim Depth Filter -->
    <filter id="basinDepth" x="-10%" y="-10%" width="120%" height="120%">
      <feOffset dx="2" dy="4"/>
      <feGaussianBlur stdDeviation="4" result="offset-blur"/>
      <feComposite operator="out" in="SourceGraphic" in2="offset-blur" result="inverse"/>
      <feFlood flood-color="#8c6f4b" flood-opacity="0.38" result="color"/>
      <feComposite operator="in" in="color" in2="inverse" result="shadow"/>
      <feComposite operator="over" in="shadow" in2="SourceGraphic"/>
    </filter>

    <!-- Embossed / Debossed Letterpress Filter -->
    <filter id="letterpress">
      <feDropShadow dx="1" dy="2" stdDeviation="1.5" flood-color="#ffffff" flood-opacity="0.85"/>
      <feDropShadow dx="-1" dy="-1" stdDeviation="1.5" flood-color="#5a411e" flood-opacity="0.55"/>
    </filter>
  </defs>

  <!-- 1. Outer Wax Puddle (with organic melted lobes) -->
  <path d="${paths.outerPath}" fill="url(#ivoryBase)" filter="url(#waxShadow)"/>
  <path d="${paths.outerPath}" fill="url(#rimLighting)" opacity="0.75"/>

  <!-- 2. Inner Recessed Wax Basin -->
  <path d="${paths.innerPath}" fill="url(#ivoryInnerBasin)" filter="url(#basinDepth)"/>
  <path d="${paths.innerPath}" stroke="url(#rimLighting)" stroke-width="3" fill="none" opacity="0.6"/>

  <!-- 3. Minimal Delicate Calligraphic Letters: S & M (identical to reference photo G & F) -->
  <g filter="url(#letterpress)">
    <!-- Main Calligraphy Text: S & M -->
    <text x="300" y="325" 
          text-anchor="middle" 
          font-family="'Great Vibes', 'Alex Brush', 'Pinyon Script', 'Kunstler Script', 'Vivaldi', cursive" 
          font-size="126" 
          font-style="italic" 
          fill="url(#calligraphyGold)"
          letter-spacing="4">
      S <tspan font-size="88" font-family="'Alex Brush', 'Great Vibes', cursive" dy="-8" fill="url(#calligraphyGold)">&amp;</tspan><tspan dy="8" font-size="126"> M</tspan>
    </text>
  </g>
</svg>

</body>
</html>`;

fs.writeFileSync('test_simple_seal.html', htmlContent);
console.log('Saved test_simple_seal.html!');

// Take screenshot using Chrome
const chromePath = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
execSync(`"${chromePath}" --headless=new --no-sandbox --disable-gpu --run-all-compositor-stages-before-draw --virtual-time-budget=2000 --screenshot="C:\\Users\\prasa\\OneDrive\\Desktop\\invitation\\assets\\test_simple_seal.png" --window-size=600,600 --default-background-color=00000000 "file:///C:/Users/prasa/OneDrive/Desktop/invitation/test_simple_seal.html"`);

console.log('Rendered assets/test_simple_seal.png successfully!');
