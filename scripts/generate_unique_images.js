const fs = require('fs');
const path = require('path');

const destinations = {
  'cancun.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#38bdf8"/>
      <stop offset="60%" stop-color="#bae6fd"/>
      <stop offset="100%" stop-color="#e0f2fe"/>
    </linearGradient>
    <linearGradient id="sea" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#06b6d4"/>
      <stop offset="50%" stop-color="#0891b2"/>
      <stop offset="100%" stop-color="#0e7490"/>
    </linearGradient>
    <linearGradient id="sand" x1="0%" y1="0%" x2="100%" y2="0%">
      <stop offset="0%" stop-color="#fef08a"/>
      <stop offset="100%" stop-color="#fde047"/>
    </linearGradient>
  </defs>
  <rect width="800" height="280" fill="url(#sky)"/>
  <circle cx="680" cy="90" r="45" fill="#f59e0b" opacity="0.9"/>
  <path d="M0 240 Q 200 230 400 245 T 800 240 L 800 450 L 0 450 Z" fill="url(#sea)"/>
  <path d="M0 340 Q 300 320 800 360 L 800 450 L 0 450 Z" fill="url(#sand)"/>
  <!-- Palm Trees -->
  <path d="M120 450 Q 140 300 160 220" stroke="#78350f" stroke-width="14" fill="none" stroke-linecap="round"/>
  <path d="M160 220 Q 100 180 60 200 M160 220 Q 130 160 110 140 M160 220 Q 200 160 230 150 M160 220 Q 220 190 250 220 M160 220 Q 170 150 160 120" stroke="#059669" stroke-width="8" fill="none" stroke-linecap="round"/>
</svg>`,

  'mexico-city.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="sky-mc" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#60a5fa"/>
      <stop offset="70%" stop-color="#93c5fd"/>
      <stop offset="100%" stop-color="#fef08a"/>
    </linearGradient>
    <linearGradient id="plaza" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#94a3b8"/>
      <stop offset="100%" stop-color="#64748b"/>
    </linearGradient>
  </defs>
  <rect width="800" height="300" fill="url(#sky-mc)"/>
  <!-- Sun & Clouds -->
  <circle cx="400" cy="180" r="70" fill="#fbbf24" opacity="0.4"/>
  <ellipse cx="200" cy="100" rx="60" ry="20" fill="#ffffff" opacity="0.8"/>
  <ellipse cx="600" cy="120" rx="80" ry="25" fill="#ffffff" opacity="0.8"/>
  <!-- Plaza Base -->
  <rect y="300" width="800" height="150" fill="url(#plaza)"/>
  <!-- Cathedral Silhouette -->
  <path d="M 220 300 L 220 170 L 260 140 L 300 170 L 300 300 Z M 500 300 L 500 170 L 540 140 L 580 170 L 580 300 Z" fill="#b45309"/>
  <rect x="300" y="200" width="200" height="100" fill="#d97706"/>
  <path d="M 370 200 C 370 150 430 150 430 200 Z" fill="#b45309"/>
</svg>`,

  'cabo-san-lucas.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="sunset-cabo" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f97316"/>
      <stop offset="50%" stop-color="#f43f5e"/>
      <stop offset="100%" stop-color="#8b5cf6"/>
    </linearGradient>
    <linearGradient id="cabo-sea" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="100%" stop-color="#0f172a"/>
    </linearGradient>
  </defs>
  <rect width="800" height="260" fill="url(#sunset-cabo)"/>
  <circle cx="450" cy="190" r="50" fill="#fef08a" opacity="0.9"/>
  <rect y="260" width="800" height="190" fill="url(#cabo-sea)"/>
  <!-- El Arco Rock Arch Silhouette -->
  <path d="M 450 380 Q 550 140 680 380 L 750 450 L 400 450 Z" fill="#78350f"/>
  <path d="M 520 380 Q 570 260 610 380 Z" fill="url(#cabo-sea)"/>
  <path d="M 320 450 L 360 300 L 420 450 Z" fill="#92400e"/>
</svg>`,

  'guadalajara.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="gdl-sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#3b82f6"/>
      <stop offset="60%" stop-color="#93c5fd"/>
      <stop offset="100%" stop-color="#e0f2fe"/>
    </linearGradient>
  </defs>
  <rect width="800" height="320" fill="url(#gdl-sky)"/>
  <circle cx="180" cy="100" r="40" fill="#fef08a" opacity="0.8"/>
  <rect y="320" width="800" height="130" fill="#475569"/>
  <!-- Guadalajara Cathedral Spires -->
  <path d="M 280 320 L 310 100 L 340 320 Z M 460 320 L 490 100 L 520 320 Z" fill="#eab308"/>
  <rect x="340" y="220" width="120" height="100" fill="#ca8a04"/>
  <path d="M 370 220 Q 400 160 430 220 Z" fill="#a16207"/>
</svg>`,

  'puerto-vallarta.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="pv-sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ec4899"/>
      <stop offset="50%" stop-color="#f97316"/>
      <stop offset="100%" stop-color="#fde047"/>
    </linearGradient>
  </defs>
  <rect width="800" height="270" fill="url(#pv-sky)"/>
  <!-- Mountain Backdrop -->
  <path d="M 0 270 L 150 160 L 350 240 L 550 140 L 800 270 Z" fill="#047857"/>
  <!-- Sea -->
  <rect y="270" width="800" height="180" fill="#0d9488"/>
  <!-- Sun -->
  <circle cx="550" cy="140" r="35" fill="#ffffff" opacity="0.9"/>
</svg>`,

  'new-york.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="nyc-sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="50%" stop-color="#312e81"/>
      <stop offset="100%" stop-color="#831843"/>
    </linearGradient>
  </defs>
  <rect width="800" height="320" fill="url(#nyc-sky)"/>
  <!-- River -->
  <rect y="320" width="800" height="130" fill="#0284c7"/>
  <!-- NYC Skyline Silhouettes -->
  <rect x="100" y="160" width="70" height="160" fill="#1e293b"/>
  <polygon points="135,80 130,160 140,160" fill="#38bdf8"/>
  <rect x="220" y="120" width="90" height="200" fill="#0f172a"/>
  <rect x="360" y="100" width="80" height="220" fill="#1e293b"/>
  <polygon points="400,40 395,100 405,100" fill="#f43f5e"/>
  <rect x="480" y="140" width="100" height="180" fill="#0f172a"/>
  <rect x="620" y="180" width="80" height="140" fill="#1e293b"/>
</svg>`,

  'los-angeles.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="la-sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#f97316"/>
      <stop offset="60%" stop-color="#fbbf24"/>
      <stop offset="100%" stop-color="#fef08a"/>
    </linearGradient>
  </defs>
  <rect width="800" height="340" fill="url(#la-sky)"/>
  <circle cx="650" cy="140" r="55" fill="#ffffff" opacity="0.85"/>
  <rect y="340" width="800" height="110" fill="#334155"/>
  <!-- LA Palm Trees Silhouette -->
  <path d="M 200 450 Q 210 250 230 120" stroke="#0f172a" stroke-width="10" fill="none"/>
  <path d="M 230 120 Q 170 80 130 100 M 230 120 Q 190 60 170 40 M 230 120 Q 270 50 300 40 M 230 120 Q 290 80 320 110" stroke="#0f172a" stroke-width="6" fill="none"/>
  <path d="M 500 450 Q 505 280 515 160" stroke="#0f172a" stroke-width="8" fill="none"/>
  <path d="M 515 160 Q 460 130 430 140 M 515 160 Q 480 100 460 90 M 515 160 Q 560 90 580 80 M 515 160 Q 570 120 590 140" stroke="#0f172a" stroke-width="5" fill="none"/>
</svg>`,

  'miami.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="miami-sky" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ec4899"/>
      <stop offset="60%" stop-color="#38bdf8"/>
      <stop offset="100%" stop-color="#a5f3fc"/>
    </linearGradient>
  </defs>
  <rect width="800" height="280" fill="url(#miami-sky)"/>
  <rect y="280" width="800" height="170" fill="#0d9488"/>
  <!-- Art Deco Buildings -->
  <rect x="120" y="160" width="100" height="120" fill="#f472b6" rx="10"/>
  <rect x="250" y="120" width="120" height="160" fill="#38bdf8" rx="10"/>
  <rect x="400" y="140" width="110" height="140" fill="#fbbf24" rx="10"/>
  <rect x="540" y="180" width="140" height="100" fill="#a7f3d0" rx="10"/>
</svg>`
};

const routes = {
  'new-york-to-cancun.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="r1-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="50%" stop-color="#0284c7"/>
      <stop offset="100%" stop-color="#06b6d4"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#r1-bg)"/>
  <circle cx="150" cy="140" r="40" fill="#38bdf8" opacity="0.3"/>
  <circle cx="650" cy="300" r="80" fill="#fef08a" opacity="0.3"/>
  <!-- Trajectory Flight Arc -->
  <path d="M 120 320 Q 400 60 680 260" stroke="#ffffff" stroke-width="4" stroke-dasharray="12,8" fill="none"/>
  <!-- Aircraft Silhouette -->
  <g transform="translate(400, 110) rotate(15)">
    <path d="M0 0 L 30 -10 L 40 -5 L 15 5 L 20 15 L 10 10 L 0 0 Z" fill="#ffffff" transform="scale(2)"/>
  </g>
</svg>`,

  'los-angeles-to-mexico-city.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="r2-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f97316"/>
      <stop offset="50%" stop-color="#ec4899"/>
      <stop offset="100%" stop-color="#3b82f6"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#r2-bg)"/>
  <!-- Clouds -->
  <ellipse cx="250" cy="350" rx="180" ry="60" fill="#ffffff" opacity="0.4"/>
  <ellipse cx="550" cy="380" rx="220" ry="70" fill="#ffffff" opacity="0.4"/>
  <!-- Trajectory Arc -->
  <path d="M 100 250 Q 400 80 700 280" stroke="#ffffff" stroke-width="4" stroke-dasharray="10,6" fill="none"/>
  <g transform="translate(380, 130) rotate(10)">
    <circle cx="0" cy="0" r="12" fill="#ffffff"/>
  </g>
</svg>`,

  'dallas-to-cancun.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="r3-bg" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#0284c7"/>
      <stop offset="60%" stop-color="#06b6d4"/>
      <stop offset="100%" stop-color="#14b8a6"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#r3-bg)"/>
  <path d="M 80 350 Q 400 100 720 220" stroke="#fef08a" stroke-width="5" stroke-dasharray="14,8" fill="none"/>
  <circle cx="720" cy="220" r="25" fill="#fef08a"/>
</svg>`,

  'chicago-to-mexico-city.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="r4-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#1e1b4b"/>
      <stop offset="50%" stop-color="#312e81"/>
      <stop offset="100%" stop-color="#4338ca"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#r4-bg)"/>
  <!-- Stars -->
  <circle cx="150" cy="80" r="3" fill="#ffffff"/>
  <circle cx="350" cy="120" r="2" fill="#ffffff"/>
  <circle cx="580" cy="60" r="4" fill="#ffffff"/>
  <path d="M 120 280 Q 400 70 680 320" stroke="#818cf8" stroke-width="4" stroke-dasharray="12,6" fill="none"/>
</svg>`,

  'miami-to-cancun.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="r5-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#0d9488"/>
      <stop offset="50%" stop-color="#06b6d4"/>
      <stop offset="100%" stop-color="#38bdf8"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#r5-bg)"/>
  <path d="M 150 200 Q 400 90 650 240" stroke="#ffffff" stroke-width="5" stroke-dasharray="10,6" fill="none"/>
  <circle cx="150" cy="200" r="18" fill="#ffffff"/>
  <circle cx="650" cy="240" r="18" fill="#fef08a"/>
</svg>`,

  'los-angeles-to-cabo-san-lucas.svg': `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 450" width="800" height="450">
  <defs>
    <linearGradient id="r6-bg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ea580c"/>
      <stop offset="50%" stop-color="#f59e0b"/>
      <stop offset="100%" stop-color="#0284c7"/>
    </linearGradient>
  </defs>
  <rect width="800" height="450" fill="url(#r6-bg)"/>
  <path d="M 100 180 Q 400 80 700 300" stroke="#ffffff" stroke-width="4" stroke-dasharray="12,8" fill="none"/>
</svg>`
};

const destDir = path.join(__dirname, '../public/images/destinations');
const routeDir = path.join(__dirname, '../public/images/routes');

if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
if (!fs.existsSync(routeDir)) fs.mkdirSync(routeDir, { recursive: true });

for (const [filename, content] of Object.entries(destinations)) {
  fs.writeFileSync(path.join(destDir, filename), content, 'utf8');
}

for (const [filename, content] of Object.entries(routes)) {
  fs.writeFileSync(path.join(routeDir, filename), content, 'utf8');
}

console.log('All unique SVG image files generated successfully.');
