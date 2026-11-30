const { execSync } = require('child_process');
const path = require('path');

const chrome = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';

function render(file, out, w = 600, h = 600, bg = '00000000') {
  const url = `file:///${path.resolve(__dirname, file).replace(/\\/g, '/')}`;
  const outPath = path.resolve(__dirname, 'assets', out);
  const cmd = `"${chrome}" --headless=new --no-sandbox --disable-gpu --run-all-compositor-stages-before-draw --virtual-time-budget=2000 --screenshot="${outPath}" --window-size=${w},${h} --default-background-color=${bg} "${url}"`;
  console.log('Rendering', out, '...');
  execSync(cmd, { stdio: 'inherit' });
}

render('compare_seals.html', 'compare_seals.png', 840, 900, 'ffffffff');
render('seal_opt1_ivory.html', 'sm_wax_seal_ivory.png', 600, 600, '00000000');
render('seal_opt3_sm.html', 'sm_wax_seal_sm.png', 600, 600, '00000000');

console.log('All seals rendered!');
