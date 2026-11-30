const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

const chrome = "C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe";
const scenesHtml = fs.readFileSync(path.resolve(__dirname, 'generate_scenes.html'), 'utf8');

const sceneIds = [
  { id: 'scene-cover', file: 'render_01_cover.png' },
  { id: 'scene-hero', file: 'render_02_hero.png' },
  { id: 'scene-scratch-covered', file: 'render_03_scratch_covered.png' },
  { id: 'scene-scratch-revealed', file: 'render_04_scratch_revealed.png' },
  { id: 'scene-timeline', file: 'render_06_timeline.png' },
  { id: 'scene-venue', file: 'render_07_venue.png' },
  { id: 'scene-blessings', file: 'render_08_blessings.png' },
];

for (const s of sceneIds) {
  // Replace class="scene" with class="scene active" for this specific ID
  let html = scenesHtml.replace(`<div class="scene" id="${s.id}">`, `<div class="scene active" id="${s.id}">`);
  const tmpPath = path.resolve(__dirname, 'temp_render.html');
  fs.writeFileSync(tmpPath, html);

  const outImg = path.resolve(__dirname, 'extracted_frames', s.file);
  execSync(`"${chrome}" --headless=new --no-sandbox --disable-gpu --run-all-compositor-stages-before-draw --virtual-time-budget=2000 --screenshot="${outImg}" --window-size=720,1280 "file:///${tmpPath.replace(/\\/g, '/')}"`);
  console.log(`Rendered: ${s.file}`);
}

if (fs.existsSync(path.resolve(__dirname, 'temp_render.html'))) {
  fs.unlinkSync(path.resolve(__dirname, 'temp_render.html'));
}
console.log('All 8 scenes rendered successfully!');
