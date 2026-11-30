# PowerShell script to generate luxury wax seal SVG, HTML showcases, and render PNGs
$cx = 300
$cy = 300
$N = 12

# 12-lobed scalloped wax rim with natural gentle organic variations
$variationsPeak = @(0.0, 2.5, -1.8, 3.2, -0.9, 1.8, -2.5, 2.8, -1.2, 3.5, -2.0, 1.0)
$variationsVal  = @(0.0, 1.2, -0.8, 1.5, -0.4, 0.9, -1.2, 1.3, -0.6, 1.6, -1.0, 0.5)

$pts = @()
for ($i = 0; $i -lt $N; $i++) {
    $aP = ($i / $N) * 2 * [Math]::PI
    $rP = 224 + $variationsPeak[$i]
    $xP = $cx + $rP * [Math]::Cos($aP)
    $yP = $cy + $rP * [Math]::Sin($aP)
    $pts += ,@($xP, $yP)

    $aV = (($i + 0.5) / $N) * 2 * [Math]::PI
    $rV = 190 + $variationsVal[$i]
    $xV = $cx + $rV * [Math]::Cos($aV)
    $yV = $cy + $rV * [Math]::Sin($aV)
    $pts += ,@($xV, $yV)
}

$total = $pts.Count
$d = "M $($pts[0][0].ToString('F1')) $($pts[0][1].ToString('F1'))"

for ($i = 0; $i -lt $total; $i++) {
    $p0 = $pts[($i - 1 + $total) % $total]
    $p1 = $pts[$i]
    $p2 = $pts[($i + 1) % $total]
    $p3 = $pts[($i + 2) % $total]

    $cp1x = $p1[0] + ($p2[0] - $p0[0]) / 6.0
    $cp1y = $p1[1] + ($p2[1] - $p0[1]) / 6.0
    $cp2x = $p2[0] - ($p3[0] - $p1[0]) / 6.0
    $cp2y = $p2[1] - ($p3[1] - $p1[1]) / 6.0

    $d += " C $($cp1x.ToString('F1')) $($cp1y.ToString('F1')), $($cp2x.ToString('F1')) $($cp2y.ToString('F1')), $($p2[0].ToString('F1')) $($p2[1].ToString('F1'))"
}
$d += " Z"

function Get-SealDefs($id) {
    return @"
    <defs>
      <!-- Base Ivory Wax Gradient -->
      <radialGradient id="ivoryBase_$id" cx="42%" cy="38%" r="60%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="22%" stop-color="#fdfaf3"/>
        <stop offset="60%" stop-color="#f3e6d3"/>
        <stop offset="85%" stop-color="#decbb0"/>
        <stop offset="100%" stop-color="#c19f77"/>
      </radialGradient>

      <!-- Inner Stamped Basin Wax Gradient -->
      <radialGradient id="basinGrad_$id" cx="45%" cy="43%" r="55%">
        <stop offset="0%" stop-color="#ffffff"/>
        <stop offset="35%" stop-color="#fcf8f0"/>
        <stop offset="70%" stop-color="#f4e8d6"/>
        <stop offset="100%" stop-color="#d9c9b0"/>
      </radialGradient>

      <!-- Rich Antique Bronze / Gold Engraving Gradient -->
      <linearGradient id="engraveGrad_$id" x1="20%" y1="15%" x2="80%" y2="85%">
        <stop offset="0%" stop-color="#7e5a26"/>
        <stop offset="30%" stop-color="#624419"/>
        <stop offset="70%" stop-color="#8a6733"/>
        <stop offset="100%" stop-color="#4d330f"/>
      </linearGradient>

      <!-- Rim Specular Lighting -->
      <linearGradient id="rimShine_$id" x1="20%" y1="10%" x2="80%" y2="90%">
        <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95"/>
        <stop offset="28%" stop-color="#ffffff" stop-opacity="0.2"/>
        <stop offset="75%" stop-color="#8c683b" stop-opacity="0.25"/>
        <stop offset="100%" stop-color="#5a3d1b" stop-opacity="0.75"/>
      </linearGradient>

      <!-- Natural Deep Wax Drop Shadow -->
      <filter id="waxShadow_$id" x="-25%" y="-25%" width="150%" height="150%">
        <feDropShadow dx="0" dy="16" stdDeviation="16" flood-color="#140d05" flood-opacity="0.38"/>
        <feDropShadow dx="0" dy="5" stdDeviation="6" flood-color="#2c1a07" flood-opacity="0.22"/>
      </filter>

      <!-- Stamped Metal Die Deboss Filter -->
      <filter id="debossFilter_$id">
        <feDropShadow dx="1.3" dy="1.6" stdDeviation="0.6" flood-color="#ffffff" flood-opacity="0.95"/>
        <feDropShadow dx="-0.9" dy="-1.1" stdDeviation="0.8" flood-color="#462c0c" flood-opacity="0.68"/>
      </filter>
    </defs>
"@
}

function Build-SealBody($id, $letterContent) {
    $defs = Get-SealDefs $id
    return @"
    $defs
    <!-- 1. Outer Poured Wax Lip with 12 Natural Rounded Scallops -->
    <path d="$d" fill="url(#ivoryBase_$id)" filter="url(#waxShadow_$id)"/>
    <path d="$d" fill="url(#rimShine_$id)" opacity="0.68"/>

    <!-- 2. Stamped Inner Circular Groove & Basin (Exact die depression) -->
    <circle cx="300" cy="300" r="164" fill="url(#basinGrad_$id)"/>
    <circle cx="300" cy="300" r="165" fill="none" stroke="rgba(255,255,255,0.92)" stroke-width="2.5"/>
    <circle cx="300" cy="300" r="162" fill="none" stroke="rgba(100,70,35,0.32)" stroke-width="1.8"/>

    <!-- 3. Stamped Luxury Calligraphy -->
    <g filter="url(#debossFilter_$id)" fill="url(#engraveGrad_$id)">
      $letterContent
    </g>
"@
}

# Typography Variations:
# Style A: S & M (stepped diagonally, matching reference photo G & F)
$lettersA = @"
  <text x="252" y="286" text-anchor="middle" font-family="'Kunstler Script', 'Great Vibes', 'Edwardian Script ITC', cursive" font-size="142" font-style="italic">S</text>
  <text x="296" y="318" text-anchor="middle" font-family="'Kunstler Script', 'Great Vibes', 'Edwardian Script ITC', cursive" font-size="70" font-style="italic">&amp;</text>
  <text x="340" y="362" text-anchor="middle" font-family="'Kunstler Script', 'Great Vibes', 'Edwardian Script ITC', cursive" font-size="142" font-style="italic">M</text>
"@

# Style B: Pure Monogram SM (intertwined)
$lettersB = @"
  <text x="268" y="336" text-anchor="middle" font-family="'Kunstler Script', 'Great Vibes', 'Edwardian Script ITC', cursive" font-size="155" font-style="italic">S</text>
  <text x="328" y="336" text-anchor="middle" font-family="'Kunstler Script', 'Great Vibes', 'Edwardian Script ITC', cursive" font-size="155" font-style="italic">M</text>
"@

# Standalone transparent HTML for Style A
$htmlA = @"
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  body { margin: 0; padding: 0; width: 600px; height: 600px; background: transparent; display: flex; align-items: center; justify-content: center; }
  svg { width: 560px; height: 560px; }
</style>
</head>
<body>
  <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
    $(Build-SealBody 'final_a' $lettersA)
  </svg>
</body>
</html>
"@

# Standalone transparent HTML for Style B
$htmlB = @"
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<style>
  body { margin: 0; padding: 0; width: 600px; height: 600px; background: transparent; display: flex; align-items: center; justify-content: center; }
  svg { width: 560px; height: 560px; }
</style>
</head>
<body>
  <svg viewBox="0 0 600 600" fill="none" xmlns="http://www.w3.org/2000/svg">
    $(Build-SealBody 'final_b' $lettersB)
  </svg>
</body>
</html>
"@

# Showcase HTML displaying on Burgundy Envelope (like photo) and Sage Green (like site)
$showcaseHtml = @"
<!DOCTYPE html>
<html>
<head>
<meta charset="UTF-8">
<title>Seal Comparison</title>
<style>
  body {
    margin: 0; padding: 30px;
    background: #111811;
    font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif;
    display: flex; flex-direction: column; align-items: center; gap: 24px;
    color: #e8dec8;
  }
  h1 { margin: 0 0 4px; font-size: 20px; letter-spacing: 2px; color: #d6af68; text-transform: uppercase; }
  p { margin: 0 0 20px; font-size: 13px; opacity: 0.8; }
  .grid {
    display: grid;
    grid-template-columns: repeat(2, 420px);
    gap: 28px;
  }
  .card {
    background: #4a151b; /* Deep Burgundy Envelope background like user reference photo */
    border: 2px solid rgba(214,175,104,0.4);
    border-radius: 20px;
    padding: 24px 20px;
    text-align: center;
    position: relative;
    box-shadow: 0 20px 40px rgba(0,0,0,0.6);
  }
  .card.green {
    background: #2b3a2a; /* Sage Green */
  }
  .badge {
    display: inline-block;
    background: rgba(214,175,104,0.2);
    border: 1px solid #d6af68;
    color: #f7e7c4;
    padding: 4px 14px;
    border-radius: 12px;
    font-size: 12px;
    letter-spacing: 1.5px;
    font-weight: 600;
    margin-bottom: 16px;
  }
  .seal-box {
    width: 290px;
    height: 290px;
    margin: 0 auto;
  }
  svg { width: 100%; height: 100%; }
  .desc {
    margin-top: 14px;
    font-size: 13px;
    color: #f5eedb;
    line-height: 1.5;
  }
</style>
</head>
<body>
  <h1>Custom Royal Wax Seal • Munna & Shreya</h1>
  <p>Ivory porcelain wax with 12 scalloped lobes &amp; antique bronze debossed engraving</p>

  <div class="grid">
    <div class="card">
      <div class="badge">STYLE 1: S &amp; M (EXACT PHOTO REPLICA)</div>
      <div class="seal-box">
        <svg viewBox="0 0 600 600">$(Build-SealBody 'sc_a' $lettersA)</svg>
      </div>
      <div class="desc">
        <strong>Stepped Calligraphy: S &amp; M</strong><br>
        Exact diagonal layout of the reference photo (G &amp; F). Top-left 'S', center '&amp;', bottom-right 'M'.
      </div>
    </div>

    <div class="card">
      <div class="badge">STYLE 2: SM INTERTWINED MONOGRAM</div>
      <div class="seal-box">
        <svg viewBox="0 0 600 600">$(Build-SealBody 'sc_b' $lettersB)</svg>
      </div>
      <div class="desc">
        <strong>Interlocking Initials: SM</strong><br>
        Pure monogram aesthetic with flourishing uppercase initials intertwined as a royal crest.
      </div>
    </div>
  </div>
</body>
</html>
"@

[System.IO.File]::WriteAllText("C:\Users\prasa\OneDrive\Desktop\invitation\standalone_seal_a.html", $htmlA)
[System.IO.File]::WriteAllText("C:\Users\prasa\OneDrive\Desktop\invitation\standalone_seal_b.html", $htmlB)
[System.IO.File]::WriteAllText("C:\Users\prasa\OneDrive\Desktop\invitation\showcase_seals.html", $showcaseHtml)

# Standalone SVG vectors
$svgA = @"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  $(Build-SealBody 'seal_a' $lettersA)
</svg>
"@

$svgB = @"
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 600" width="100%" height="100%">
  $(Build-SealBody 'seal_b' $lettersB)
</svg>
"@

[System.IO.File]::WriteAllText("C:\Users\prasa\OneDrive\Desktop\invitation\assets\sm_wax_seal.svg", $svgA)
[System.IO.File]::WriteAllText("C:\Users\prasa\OneDrive\Desktop\invitation\assets\sm_wax_seal_monogram.svg", $svgB)

Write-Host "Files written. Launching Chrome headless to render PNGs..."

$chrome = "C:\Program Files\Google\Chrome\Application\chrome.exe"

# 1. Render showcase
Start-Process -FilePath $chrome -ArgumentList '--headless=new', '--no-sandbox', '--disable-gpu', '--virtual-time-budget=2000', '--screenshot=C:\Users\prasa\OneDrive\Desktop\invitation\assets\showcase_seals.png', '--window-size=920,540', 'file:///C:/Users/prasa/OneDrive/Desktop/invitation/showcase_seals.html' -Wait

# 2. Render Style A transparent PNG (sm_wax_seal.png)
Start-Process -FilePath $chrome -ArgumentList '--headless=new', '--no-sandbox', '--disable-gpu', '--virtual-time-budget=2000', '--screenshot=C:\Users\prasa\OneDrive\Desktop\invitation\assets\sm_wax_seal.png', '--window-size=600,600', '--default-background-color=00000000', 'file:///C:/Users/prasa/OneDrive/Desktop/invitation/standalone_seal_a.html' -Wait

# 3. Render Style B transparent PNG (sm_wax_seal_monogram.png)
Start-Process -FilePath $chrome -ArgumentList '--headless=new', '--no-sandbox', '--disable-gpu', '--virtual-time-budget=2000', '--screenshot=C:\Users\prasa\OneDrive\Desktop\invitation\assets\sm_wax_seal_monogram.png', '--window-size=600,600', '--default-background-color=00000000', 'file:///C:/Users/prasa/OneDrive/Desktop/invitation/standalone_seal_b.html' -Wait

Write-Host "All seals rendered successfully!"
