const fs = require('fs');
const { execSync } = require('child_process');

const targets = [
  { name: 'preview_scratch.png', offset: 700 },
  { name: 'preview_countdown.png', offset: 1300 },
  { name: 'preview_timeline.png', offset: 1850 },
  { name: 'preview_venue.png', offset: 2550 },
  { name: 'preview_rsvp.png', offset: 3300 }
];

let baseHtml = fs.readFileSync('index.html', 'utf8');
baseHtml = baseHtml.replace('class="envelope-gatefold-overlay" id="envelopeCover"', 'class="envelope-gatefold-overlay opened" id="envelopeCover" style="display:none;"');
baseHtml = baseHtml.replace('class="silk-curtains-container" id="silkCurtains"', 'class="silk-curtains-container parted" id="silkCurtains" style="display:none;"');

for (const t of targets) {
  let html = baseHtml.replace('</body>', `
    <script>
      window.addEventListener('DOMContentLoaded', () => {
        setTimeout(() => {
          const sc = document.getElementById('scrollContent');
          if (sc) sc.scrollTop = ${t.offset};
        }, 100);
      });
    </script>
  </body>`);
  
  fs.writeFileSync('temp_snap.html', html);
  execSync(`"C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe" --headless=new --no-sandbox --disable-gpu --run-all-compositor-stages-before-draw --virtual-time-budget=2000 --screenshot="C:\\Users\\prasa\\OneDrive\\Desktop\\invitation\\assets\\${t.name}" --window-size=420,860 "file:///C:/Users/prasa/OneDrive/Desktop/invitation/temp_snap.html"`);
  console.log('Saved', t.name);
}

if (fs.existsSync('temp_snap.html')) fs.unlinkSync('temp_snap.html');
console.log('All done!');
