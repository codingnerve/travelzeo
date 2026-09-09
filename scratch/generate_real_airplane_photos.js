const fs = require('fs');
const path = require('path');

const routesDir = path.join(process.cwd(), 'public', 'images', 'routes');
if (!fs.existsSync(routesDir)) {
  fs.mkdirSync(routesDir, { recursive: true });
}

// Convert real photography images to base64 so they embed 100% reliably in SVGs
const realHeroBase64 = fs.readFileSync(path.join(process.cwd(), 'public', 'images', 'real_airplane_hero.jpg')).toString('base64');
const takeoffHeroBase64 = fs.readFileSync(path.join(process.cwd(), 'public', 'images', 'takeoff_airplane_hero.jpg')).toString('base64');

const realHeroUri = `data:image/jpeg;base64,${realHeroBase64}`;
const takeoffHeroUri = `data:image/jpeg;base64,${takeoffHeroBase64}`;

const photoConfigs = [
  {
    fileName: 'new-york-to-cancun.svg',
    imageUri: realHeroUri,
    title: 'NEW YORK ➔ CANCÚN',
    subtitle: 'JFK · CUN • NON-STOP DAYLIGHT FLIGHT',
    overlayGrad: ['rgba(3, 105, 161, 0.4)', 'rgba(7, 36, 54, 0.85)'],
    badgeColor: '#38bdf8',
    imageTransform: 'scale(1.1) translate(-20px, -10px)'
  },
  {
    fileName: 'los-angeles-to-mexico-city.svg',
    imageUri: takeoffHeroUri,
    title: 'LOS ANGELES ➔ MEXICO CITY',
    subtitle: 'LAX · MEX • SUNSET EXPRESS FLIGHT',
    overlayGrad: ['rgba(194, 65, 12, 0.35)', 'rgba(67, 20, 7, 0.85)'],
    badgeColor: '#fbbf24',
    imageTransform: 'scale(1.15) translate(0px, 0px)'
  },
  {
    fileName: 'dallas-to-cancun.svg',
    imageUri: realHeroUri,
    title: 'DALLAS ➔ CANCÚN',
    subtitle: 'DFW · CUN • HIGH ALTITUDE CRUISE',
    overlayGrad: ['rgba(30, 58, 138, 0.5)', 'rgba(15, 23, 42, 0.85)'],
    badgeColor: '#60a5fa',
    imageTransform: 'scale(1.2) translate(-40px, -20px) rotate(2deg)'
  },
  {
    fileName: 'chicago-to-mexico-city.svg',
    title: 'CHICAGO ➔ MEXICO CITY',
    imageUri: takeoffHeroUri,
    subtitle: 'ORD · MEX • MORNING SUNRISE DEPARTURE',
    overlayGrad: ['rgba(13, 148, 136, 0.4)', 'rgba(4, 47, 46, 0.85)'],
    badgeColor: '#2dd4bf',
    imageTransform: 'scale(1.15) translate(-10px, -15px)'
  },
  {
    fileName: 'miami-to-cancun.svg',
    imageUri: realHeroUri,
    title: 'MIAMI ➔ CANCÚN',
    subtitle: 'MIA · CUN • CARIBBEAN SEA FLIGHT',
    overlayGrad: ['rgba(14, 116, 144, 0.4)', 'rgba(8, 40, 60, 0.85)'],
    badgeColor: '#38bdf8',
    imageTransform: 'scale(1.25) translate(-30px, 0px)'
  },
  {
    fileName: 'los-angeles-to-cabo-san-lucas.svg',
    imageUri: takeoffHeroUri,
    title: 'LOS ANGELES ➔ CABO SAN LUCAS',
    subtitle: 'LAX · SJD • PACIFIC COASTAL TWILIGHT',
    overlayGrad: ['rgba(76, 29, 149, 0.45)', 'rgba(30, 27, 75, 0.85)'],
    badgeColor: '#f472b6',
    imageTransform: 'scale(1.1) translate(10px, -10px)'
  }
];

photoConfigs.forEach((config) => {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" viewBox="0 0 640 360" width="100%" height="100%">
  <defs>
    <linearGradient id="overlayGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="${config.overlayGrad[0]}" />
      <stop offset="100%" stop-color="${config.overlayGrad[1]}" />
    </linearGradient>

    <filter id="photoGlow">
      <feComponentTransfer>
        <feFuncR type="linear" slope="1.05" />
        <feFuncG type="linear" slope="1.05" />
        <feFuncB type="linear" slope="1.05" />
      </feComponentTransfer>
    </filter>
  </defs>

  <!-- Real Airplane Photo Base -->
  <g transform="${config.imageTransform}">
    <image href="${config.imageUri}" x="0" y="0" width="680" height="380" preserveAspectRatio="xMidYMid slice" filter="url(#photoGlow)" />
  </g>

  <!-- Brand Color & Lighting Tint Overlay -->
  <rect width="640" height="360" fill="url(#overlayGrad)" />

  <!-- Top Route Badge -->
  <g transform="translate(24, 24)">
    <rect width="270" height="42" rx="12" fill="#041724" fill-opacity="0.85" stroke="${config.badgeColor}" stroke-opacity="0.6" stroke-width="1.5" />
    <text x="16" y="26" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="13" fill="#ffffff" letter-spacing="0.5">
      ✈ ${config.title}
    </text>
  </g>

  <!-- Bottom Flight Details Pill -->
  <g transform="translate(24, 305)">
    <rect width="240" height="28" rx="14" fill="#072436" fill-opacity="0.9" stroke="${config.badgeColor}" stroke-opacity="0.7" stroke-width="1" />
    <text x="14" y="19" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="11" fill="#ffffff" letter-spacing="0.5">
      ${config.subtitle}
    </text>
  </g>
</svg>
  `;

  fs.writeFileSync(path.join(routesDir, config.fileName), svg.trim());
  console.log(`Generated real photo banner: ${config.fileName}`);
});
