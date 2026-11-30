const fs = require('fs');

const cx = 300, cy = 300;
const N = 64;
let outerPoints = [];
let innerPoints = [];

for (let i = 0; i < N; i++) {
  const theta = (i / N) * 2 * Math.PI;
  // Natural melted wax lobes (combination of harmonics for realistic poured wax)
  const rOuter = 210 + 16 * Math.sin(7 * theta) + 9 * Math.cos(4 * theta + 0.3) + 4 * Math.sin(11 * theta);
  const rInner = 168 + 10 * Math.sin(7 * theta) + 5 * Math.cos(4 * theta + 0.3);
  
  const xO = cx + rOuter * Math.cos(theta);
  const yO = cy + rOuter * Math.sin(theta);
  const xI = cx + rInner * Math.cos(theta);
  const yI = cy + rInner * Math.sin(theta);
  
  outerPoints.push([xO, yO]);
  innerPoints.push([xI, yI]);
}

function pointsToSvg(pts) {
  let d = `M ${pts[0][0].toFixed(1)} ${pts[0][1].toFixed(1)}`;
  for (let i = 0; i < pts.length; i++) {
    const p0 = pts[(i - 1 + pts.length) % pts.length];
    const p1 = pts[i];
    const p2 = pts[(i + 1) % pts.length];
    const p3 = pts[(i + 2) % pts.length];
    
    const cp1x = p1[0] + (p2[0] - p0[0]) / 6;
    const cp1y = p1[1] + (p2[1] - p0[1]) / 6;
    const cp2x = p2[0] - (p3[0] - p1[0]) / 6;
    const cp2y = p2[1] - (p3[1] - p1[1]) / 6;
    
    d += ` C ${cp1x.toFixed(1)} ${cp1y.toFixed(1)}, ${cp2x.toFixed(1)} ${cp2y.toFixed(1)}, ${p2[0].toFixed(1)} ${p2[1].toFixed(1)}`;
  }
  d += ' Z';
  return d;
}

const outerPath = pointsToSvg(outerPoints);
const innerPath = pointsToSvg(innerPoints);

fs.writeFileSync('seal_paths.json', JSON.stringify({ outerPath, innerPath }, null, 2));
console.log('Saved seal_paths.json successfully!');
