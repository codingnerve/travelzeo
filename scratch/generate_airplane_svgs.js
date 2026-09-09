const fs = require('fs');
const path = require('path');

const routesDir = path.join(process.cwd(), 'public', 'images', 'routes');
if (!fs.existsSync(routesDir)) {
  fs.mkdirSync(routesDir, { recursive: true });
}

// Common Plane SVG Path Silhouette (Detailed Jet Airliner with engines & wings)
const planePath = `
  M 120 40 
  C 130 40, 150 45, 170 52 
  L 320 100 
  L 320 115 
  L 180 90 
  L 180 150 
  L 220 180 
  L 220 192 
  L 165 178 
  L 110 192 
  L 110 180 
  L 150 150 
  L 150 90 
  L 40 108 
  L 40 92 
  L 110 52 
  Z
`;

const routeConfigs = [
  {
    fileName: 'new-york-to-cancun.svg',
    title: 'NEW YORK ➔ CANCÚN',
    subtitle: 'JFK · CUN • NON-STOP DAYLIGHT FLIGHT',
    bgGradient: ['#0284c7', '#0369a1', '#0f172a'],
    accentColor: '#38bdf8',
    sunColor: '#fef08a',
    planeTransform: 'translate(220, 20) scale(1.1) rotate(-8)',
    clouds: true,
    seaWaves: true,
    timeOfDay: 'Daylight Flight'
  },
  {
    fileName: 'los-angeles-to-mexico-city.svg',
    title: 'LOS ANGELES ➔ MEXICO CITY',
    subtitle: 'LAX · MEX • SUNSET EXPRESS',
    bgGradient: ['#c2410c', '#9a3412', '#431407'],
    accentColor: '#fbbf24',
    sunColor: '#f97316',
    planeTransform: 'translate(260, 10) scale(1.15) rotate(-18)',
    clouds: true,
    mountainSkyline: true,
    timeOfDay: 'Golden Hour'
  },
  {
    fileName: 'dallas-to-cancun.svg',
    title: 'DALLAS ➔ CANCÚN',
    subtitle: 'DFW · CUN • HIGH ALTITUDE CRUISE',
    bgGradient: ['#1e3a8a', '#1e1b4b', '#0f172a'],
    accentColor: '#60a5fa',
    sunColor: '#93c5fd',
    planeTransform: 'translate(210, 45) scale(1.05) rotate(4)',
    clouds: true,
    jetTrails: true,
    timeOfDay: 'Stratosphere Cruise'
  },
  {
    fileName: 'chicago-to-mexico-city.svg',
    title: 'CHICAGO ➔ MEXICO CITY',
    subtitle: 'ORD · MEX • MORNING SUNRISE DEPARTURE',
    bgGradient: ['#0d9488', '#115e59', '#042f2e'],
    accentColor: '#5eead4',
    sunColor: '#fef08a',
    planeTransform: 'translate(240, 15) scale(1.1) rotate(-14)',
    clouds: true,
    sunRays: true,
    timeOfDay: 'Morning Takeoff'
  },
  {
    fileName: 'miami-to-cancun.svg',
    title: 'MIAMI ➔ CANCÚN',
    subtitle: 'MIA · CUN • CARIBBEAN ISLAND FLIGHT',
    bgGradient: ['#06b6d4', '#0e7490', '#164e63'],
    accentColor: '#a5f3fc',
    sunColor: '#fef08a',
    planeTransform: 'translate(230, 30) scale(1.08) rotate(-5)',
    clouds: true,
    seaWaves: true,
    islandReefs: true,
    timeOfDay: 'Tropical Hop'
  },
  {
    fileName: 'los-angeles-to-cabo-san-lucas.svg',
    title: 'LOS ANGELES ➔ CABO SAN LUCAS',
    subtitle: 'LAX · SJD • PACIFIC COASTAL TWILIGHT',
    bgGradient: ['#4c1d95', '#312e81', '#1e1b4b'],
    accentColor: '#f472b6',
    sunColor: '#fb7185',
    planeTransform: 'translate(250, 25) scale(1.12) rotate(-10)',
    clouds: true,
    mountainSkyline: true,
    twilightStars: true,
    timeOfDay: 'Twilight Coastal'
  }
];

routeConfigs.forEach((config) => {
  const svg = `
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 360" width="100%" height="100%">
  <defs>
    <linearGradient id="skyGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="${config.bgGradient[0]}" />
      <stop offset="50%" stop-color="${config.bgGradient[1]}" />
      <stop offset="100%" stop-color="${config.bgGradient[2]}" />
    </linearGradient>

    <linearGradient id="planeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.95" />
      <stop offset="100%" stop-color="${config.accentColor}" stop-opacity="0.8" />
    </linearGradient>

    <linearGradient id="cloudGrad" x1="0%" y1="0%" x2="0%" y2="100%">
      <stop offset="0%" stop-color="#ffffff" stop-opacity="0.3" />
      <stop offset="100%" stop-color="#ffffff" stop-opacity="0.05" />
    </linearGradient>
  </defs>

  <!-- Background Sky -->
  <rect width="640" height="360" fill="url(#skyGrad)" />

  <!-- Sun Glow -->
  <circle cx="520" cy="90" r="80" fill="${config.sunColor}" opacity="0.25" filter="blur(20px)" />
  <circle cx="520" cy="90" r="35" fill="${config.sunColor}" opacity="0.6" />

  ${config.sunRays ? `
  <line x1="520" y1="90" x2="300" y2="250" stroke="${config.sunColor}" stroke-opacity="0.25" stroke-width="40" stroke-dasharray="10,20" />
  <line x1="520" y1="90" x2="200" y2="300" stroke="${config.sunColor}" stroke-opacity="0.2" stroke-width="60" />
  ` : ''}

  ${config.jetTrails ? `
  <!-- Jet Trails -->
  <path d="M 0 180 Q 200 160 380 140" stroke="#ffffff" stroke-opacity="0.3" stroke-width="4" stroke-linecap="round" />
  <path d="M 0 190 Q 200 170 380 150" stroke="#ffffff" stroke-opacity="0.2" stroke-width="3" stroke-linecap="round" />
  ` : ''}

  ${config.seaWaves ? `
  <!-- Sea Horizon -->
  <path d="M 0 260 Q 160 250 320 260 T 640 260 L 640 360 L 0 360 Z" fill="#0284c7" opacity="0.3" />
  <path d="M 0 290 Q 160 280 320 290 T 640 290 L 640 360 L 0 360 Z" fill="#0f172a" opacity="0.4" />
  ` : ''}

  ${config.mountainSkyline ? `
  <!-- Mountain Silhouette -->
  <path d="M 0 360 L 0 290 L 90 240 L 180 280 L 290 220 L 410 270 L 530 210 L 640 260 L 640 360 Z" fill="#0f172a" opacity="0.65" />
  ` : ''}

  ${config.islandReefs ? `
  <!-- Island Reef Outlines -->
  <ellipse cx="140" cy="300" rx="70" ry="25" fill="#2dd4bf" opacity="0.3" />
  <ellipse cx="420" cy="320" rx="90" ry="20" fill="#2dd4bf" opacity="0.25" />
  ` : ''}

  <!-- Clouds -->
  <path d="M -20 220 Q 30 180 90 210 Q 150 180 210 210 Q 260 190 320 220 L 320 360 L -20 360 Z" fill="url(#cloudGrad)" />
  <path d="M 380 200 Q 430 170 490 195 Q 540 170 600 195 Q 640 180 670 210 L 670 360 L 380 360 Z" fill="url(#cloudGrad)" />

  <!-- Commercial Airplane Graphic -->
  <g transform="${config.planeTransform}" filter="drop-shadow(0px 10px 15px rgba(0,0,0,0.5))">
    <!-- Airplane Body Silhouette -->
    <path d="M 40 120 C 60 118 130 115 190 115 C 260 115 330 100 370 70 C 390 55 400 35 410 35 C 412 35 415 42 410 50 C 400 65 385 85 365 102 C 345 118 310 130 260 138 L 110 150 C 70 152 40 145 20 135 C 10 130 20 122 40 120 Z" fill="url(#planeGrad)" />
    <!-- Wing -->
    <path d="M 190 125 L 290 210 C 295 214 285 218 275 212 L 180 140 Z" fill="#ffffff" opacity="0.9" />
    <path d="M 230 118 L 330 35 C 335 30 342 32 338 40 L 255 120 Z" fill="${config.accentColor}" opacity="0.8" />
    <!-- Tail Fin -->
    <path d="M 50 125 L 10 60 C 5 53 15 52 22 58 L 75 123 Z" fill="${config.accentColor}" />
    <!-- Jet Engine -->
    <rect x="230" y="150" width="35" height="14" rx="7" fill="#0f172a" opacity="0.8" />
    <circle cx="260" cy="157" r="5" fill="${config.accentColor}" />
  </g>

  <!-- Route Information Overlay Badge -->
  <g transform="translate(24, 24)">
    <rect width="260" height="42" rx="12" fill="#041724" fill-opacity="0.8" stroke="${config.accentColor}" stroke-opacity="0.5" stroke-width="1.5" />
    <text x="16" y="26" font-family="system-ui, -apple-system, sans-serif" font-weight="900" font-size="13" fill="#ffffff" letter-spacing="0.5">
      ✈ ${config.title}
    </text>
  </g>

  <!-- Flight Status Pill -->
  <g transform="translate(24, 305)">
    <rect width="210" height="28" rx="14" fill="${config.accentColor}" fill-opacity="0.2" stroke="${config.accentColor}" stroke-opacity="0.6" stroke-width="1" />
    <text x="14" y="19" font-family="system-ui, -apple-system, sans-serif" font-weight="800" font-size="11" fill="#ffffff" letter-spacing="0.5">
      ${config.subtitle}
    </text>
  </g>
</svg>
  `;

  fs.writeFileSync(path.join(routesDir, config.fileName), svg.trim());
  console.log(`Generated ${config.fileName}`);
});
