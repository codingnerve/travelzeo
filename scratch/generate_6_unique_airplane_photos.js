const fs = require('fs');
const path = require('path');

const routesDir = path.join(process.cwd(), 'public', 'images', 'routes');
if (!fs.existsSync(routesDir)) {
  fs.mkdirSync(routesDir, { recursive: true });
}

// Read base real photography files
const realHeroBase64 = fs.readFileSync(path.join(process.cwd(), 'public', 'images', 'real_airplane_hero.jpg')).toString('base64');
const takeoffHeroBase64 = fs.readFileSync(path.join(process.cwd(), 'public', 'images', 'takeoff_airplane_hero.jpg')).toString('base64');

const realHeroUri = `data:image/jpeg;base64,${realHeroBase64}`;
const takeoffHeroUri = `data:image/jpeg;base64,${takeoffHeroBase64}`;

// 6 TOTALLY DIFFERENT photo crop, scale, flip, and lighting compositions
const photoConfigs = [
  {
    fileName: 'new-york-to-cancun.svg',
    imageUri: realHeroUri,
    title: 'NEW YORK ➔ CANCÚN',
    subtitle: 'JFK · CUN • NON-STOP DAYLIGHT FLIGHT',
    overlayGrad: ['rgba(2, 132, 199, 0.35)', 'rgba(7, 36, 54, 0.9)'],
    badgeColor: '#38bdf8',
    // Zoomed on nose & front fuselage
    imageTransform: 'translate(-40px, -20px) scale(1.35) rotate(-3deg)'
  },
  {
    fileName: 'los-angeles-to-mexico-city.svg',
    imageUri: takeoffHeroUri,
    title: 'LOS ANGELES ➔ MEXICO CITY',
    subtitle: 'LAX · MEX • SUNSET EXPRESS DEPARTURE',
    overlayGrad: ['rgba(194, 65, 12, 0.4)', 'rgba(67, 20, 7, 0.92)'],
    badgeColor: '#fbbf24',
    // Zoomed on sunset takeoff tail and engine
    imageTransform: 'translate(30px, -40px) scale(1.4) rotate(-8deg)'
  },
  {
    fileName: 'dallas-to-cancun.svg',
    imageUri: realHeroUri,
    title: 'DALLAS ➔ CANCÚN',
    subtitle: 'DFW · CUN • HIGH ALTITUDE STRATOSPHERE',
    overlayGrad: ['rgba(30, 58, 138, 0.5)', 'rgba(15, 23, 42, 0.95)'],
    badgeColor: '#60a5fa',
    // Flipped horizontally & zoomed on right wing perspective
    imageTransform: 'scale(-1.4, 1.4) translate(-420px, -30px) rotate(5deg)'
  },
  {
    fileName: 'chicago-to-mexico-city.svg',
    imageUri: takeoffHeroUri,
    title: 'CHICAGO ➔ MEXICO CITY',
    subtitle: 'ORD · MEX • MORNING SUNRISE CLIMB',
    overlayGrad: ['rgba(13, 148, 136, 0.45)', 'rgba(4, 47, 46, 0.92)'],
    badgeColor: '#2dd4bf',
    // Flipped horizontally & zoomed on ascending climb
    imageTransform: 'scale(-1.3, 1.3) translate(-450px, -60px) rotate(-12deg)'
  },
  {
    fileName: 'miami-to-cancun.svg',
    imageUri: realHeroUri,
    title: 'MIAMI ➔ CANCÚN',
    subtitle: 'MIA · CUN • CARIBBEAN BLUE CRUISE',
    overlayGrad: ['rgba(6, 182, 212, 0.4)', 'rgba(8, 40, 60, 0.9)'],
    badgeColor: '#38bdf8',
    // Low angle overhead perspective
    imageTransform: 'translate(-100px, -80px) scale(1.6) rotate(-15deg)'
  },
  {
    fileName: 'los-angeles-to-cabo-san-lucas.svg',
    imageUri: takeoffHeroUri,
    title: 'LOS ANGELES ➔ CABO SAN LUCAS',
    subtitle: 'LAX · SJD • PACIFIC TWILIGHT COASTAL',
    overlayGrad: ['rgba(76, 29, 149, 0.5)', 'rgba(30, 27, 75, 0.92)'],
    badgeColor: '#f472b6',
    // High contrast silhouette twilight perspective
    imageTransform: 'translate(-30px, 20px) scale(1.25) rotate(4deg)'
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

    <filter id="photoEnhance">
      <feComponentTransfer>
        <feFuncR type="linear" slope="1.1" />
        <feFuncG type="linear" slope="1.1" />
        <feFuncB type="linear" slope="1.1" />
      </feComponentTransfer>
    </filter>
  </defs>

  <!-- Real Airplane Photo Base Layer with Unique Crop/Transform -->
  <g transform="${config.imageTransform}">
    <image href="${config.imageUri}" x="0" y="0" width="640" height="360" preserveAspectRatio="xMidYMid slice" filter="url(#photoEnhance)" />
  </g>

  <!-- Unique Color Atmosphere & Vignette Overlay -->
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
    <rect width="250" height="28" rx="14" fill="#072436" fill-opacity="0.9" stroke="${config.badgeColor}" stroke-opacity="0.7" stroke-width="1" />
    <text x="14" y="19" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="11" fill="#ffffff" letter-spacing="0.5">
      ${config.subtitle}
    </text>
  </g>
</svg>
  `;

  fs.writeFileSync(path.join(routesDir, config.fileName), svg.trim());
  console.log(`Generated 100% unique photo banner: ${config.fileName}`);
});
