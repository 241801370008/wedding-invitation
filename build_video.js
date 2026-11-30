const { execSync } = require('child_process');
const path = require('path');
const fs = require('fs');

const ffmpeg = 'C:\\Program Files\\AI ExpertMeet\\resources\\bindings\\FFmpeg\\ffmpeg.exe';

// Decreased scene screen times (15s total, perfectly synced with 15s audio soundtrack)
const scenes = [
  { file: 'extracted_frames/render_01_cover.png', dur: 2.0 },
  { file: 'extracted_frames/render_02_hero.png', dur: 3.0, trans: 'vertopen' },
  { file: 'extracted_frames/render_03_scratch_covered.png', dur: 1.4, trans: 'smoothup' },
  { file: 'extracted_frames/render_04_scratch_revealed.png', dur: 2.8, trans: 'radial' },
  { file: 'extracted_frames/render_06_timeline.png', dur: 3.2, trans: 'smoothup' },
  { file: 'extracted_frames/render_07_venue.png', dur: 2.8, trans: 'smoothup' },
  { file: 'extracted_frames/render_08_blessings.png', dur: 3.4, trans: 'fade' },
];

let inputArgs = '';
scenes.forEach((s) => {
  inputArgs += ` -loop 1 -t ${s.dur} -i "${path.resolve(__dirname, s.file)}"`;
});

// Build filter_complex
// Scale each to 720x1280 and set fps=30
let filterParts = [];
scenes.forEach((_, i) => {
  filterParts.push(`[${i}:v]scale=720:1280,fps=30,format=yuv420p[v${i}]`);
});

const transDur = 0.6;
let offsets = [];
let currentOffset = scenes[0].dur - transDur;
offsets.push(Math.round(currentOffset * 100) / 100);

for (let i = 1; i < scenes.length - 1; i++) {
  currentOffset = currentOffset + scenes[i].dur - transDur;
  offsets.push(Math.round(currentOffset * 100) / 100);
}

let lastLabel = 'v0';
for (let i = 1; i < scenes.length; i++) {
  const trans = scenes[i].trans;
  const offset = offsets[i - 1];
  const nextLabel = (i === scenes.length - 1) ? 'vfinal' : `xf${i}`;
  filterParts.push(`[${lastLabel}][v${i}]xfade=transition=${trans}:duration=${transDur}:offset=${offset}[${nextLabel}]`);
  lastLabel = nextLabel;
}

const filterComplex = filterParts.join(';');
const audioFile = path.resolve(__dirname, 'assets', 'audio.mp3');
const outFile = path.resolve(__dirname, 'Wedding_Invitation_Munna_Shreya.mp4');

const cmd = `"${ffmpeg}" ${inputArgs} -i "${audioFile}" -filter_complex "${filterComplex};[7:a]afade=t=out:st=14.2:d=0.8[afinal]" -map "[vfinal]" -map "[afinal]" -c:v h264_mf -b:v 3500k -c:a aac -b:a 192k -movflags +faststart -shortest "${outFile}" -y`;

console.log('Rendering fast-paced Wedding_Invitation_Munna_Shreya.mp4 with decreased screen times...');
execSync(cmd, { stdio: 'inherit' });
console.log('Video rendering complete!');
