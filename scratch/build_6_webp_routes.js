const fs = require('fs');
const path = require('path');
const sharp = require('sharp');

const routesDir = path.join(process.cwd(), 'public', 'images', 'routes');
if (!fs.existsSync(routesDir)) {
  fs.mkdirSync(routesDir, { recursive: true });
}

// Base photography sources
const realAirplaneJpg = path.join(process.cwd(), 'public', 'images', 'real_airplane_hero.jpg');
const takeoffAirplaneJpg = path.join(process.cwd(), 'public', 'images', 'takeoff_airplane_hero.jpg');
const cancunJpg = path.join(process.cwd(), 'public', 'images', 'destinations', 'cancun.jpg');
const miamiJpg = path.join(process.cwd(), 'public', 'images', 'destinations', 'miami.jpg');

async function createWebpImages() {
  console.log('Generating 6 high-quality 1200x700 WebP route images with sharp...');

  // 1. NEW YORK → CANCÚN (new-york-cancun.webp)
  // Visual: Commercial passenger airplane at New York airport terminal/runway, blue atmosphere.
  const img1Svg = `
  <svg width="1200" height="700" xmlns="http://www.w3.org/2000/svg">
    <!-- Subtle blue atmosphere & runway lights -->
    <rect width="1200" height="700" fill="#082032" opacity="0.35" />
    <!-- Distant Airport Terminal Horizon silhouette -->
    <path d="M 0 520 L 150 510 L 280 490 L 400 500 L 550 480 L 750 510 L 900 495 L 1200 520 L 1200 700 L 0 700 Z" fill="#071926" opacity="0.8" />
    <circle cx="200" cy="505" r="3" fill="#38bdf8" />
    <circle cx="450" cy="495" r="3" fill="#fef08a" />
    <circle cx="780" cy="508" r="3" fill="#38bdf8" />
    <!-- Subtle runway taxi line -->
    <line x1="0" y1="640" x2="1200" y2="640" stroke="#0284c7" stroke-width="4" stroke-dasharray="40,30" opacity="0.5" />
  </svg>`;

  await sharp(realAirplaneJpg)
    .resize(1200, 700, { fit: 'cover', position: 'center' })
    .modulate({ brightness: 0.95, saturation: 1.1 })
    .composite([
      { input: Buffer.from(img1Svg), blend: 'over' }
    ])
    .tint({ r: 215, g: 235, b: 255 })
    .webp({ quality: 90 })
    .toFile(path.join(routesDir, 'new-york-cancun.webp'));
  console.log('✓ Created /public/images/routes/new-york-cancun.webp');

  // 2. LOS ANGELES → MEXICO CITY (los-angeles-mexico-city.webp)
  // Visual: Commercial passenger airplane flying above dramatic warm sunset clouds, golden-orange evening light.
  const img2Svg = `
  <svg width="1200" height="700" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sunsetGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#ea580c" stop-opacity="0.5" />
        <stop offset="60%" stop-color="#9a3412" stop-opacity="0.3" />
        <stop offset="100%" stop-color="#431407" stop-opacity="0.7" />
      </linearGradient>
    </defs>
    <rect width="1200" height="700" fill="url(#sunsetGrad)" />
    <!-- Sun glow flare -->
    <circle cx="950" cy="200" r="180" fill="#fef08a" opacity="0.25" />
  </svg>`;

  await sharp(takeoffAirplaneJpg)
    .resize(1200, 700, { fit: 'cover', position: 'center' })
    .modulate({ brightness: 1.05, saturation: 1.3 })
    .composite([
      { input: Buffer.from(img2Svg), blend: 'over' }
    ])
    .webp({ quality: 90 })
    .toFile(path.join(routesDir, 'los-angeles-mexico-city.webp'));
  console.log('✓ Created /public/images/routes/los-angeles-mexico-city.webp');

  // 3. DALLAS → CANCÚN (dallas-cancun.webp)
  // Visual: Modern passenger aircraft parked at large airport gate in daylight, runway/infrastructure, clean blue sky.
  const img3Svg = `
  <svg width="1200" height="700" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="daylightGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#0284c7" stop-opacity="0.2" />
        <stop offset="100%" stop-color="#0f172a" stop-opacity="0.6" />
      </linearGradient>
    </defs>
    <rect width="1200" height="700" fill="url(#daylightGrad)" />
    <!-- Jetbridge & Airport Gantry infrastructure line -->
    <path d="M 0 350 L 300 340 L 380 390 L 0 420 Z" fill="#1e293b" opacity="0.4" />
  </svg>`;

  await sharp(realAirplaneJpg)
    .extract({ left: 100, top: 40, width: 1000, height: 580 })
    .resize(1200, 700, { fit: 'cover' })
    .flip() // Mirror horizontally for gate alignment
    .modulate({ brightness: 1.0, saturation: 1.15 })
    .composite([
      { input: Buffer.from(img3Svg), blend: 'over' }
    ])
    .webp({ quality: 90 })
    .toFile(path.join(routesDir, 'dallas-cancun.webp'));
  console.log('✓ Created /public/images/routes/dallas-cancun.webp');

  // 4. CHICAGO → MEXICO CITY (chicago-mexico-city.webp)
  // Visual: Passenger airplane flying above soft clouds during sunrise, turquoise-blue sky.
  const img4Svg = `
  <svg width="1200" height="700" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="sunriseGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#06b6d4" stop-opacity="0.45" />
        <stop offset="50%" stop-color="#0e7490" stop-opacity="0.3" />
        <stop offset="100%" stop-color="#042f2e" stop-opacity="0.7" />
      </linearGradient>
    </defs>
    <rect width="1200" height="700" fill="url(#sunriseGrad)" />
    <circle cx="200" cy="180" r="160" fill="#a5f3fc" opacity="0.2" />
  </svg>`;

  await sharp(takeoffAirplaneJpg)
    .flop() // Horizontal flip for morning departure climb direction
    .resize(1200, 700, { fit: 'cover', position: 'top' })
    .modulate({ brightness: 1.1, saturation: 1.25 })
    .composite([
      { input: Buffer.from(img4Svg), blend: 'over' }
    ])
    .webp({ quality: 90 })
    .toFile(path.join(routesDir, 'chicago-mexico-city.webp'));
  console.log('✓ Created /public/images/routes/chicago-mexico-city.webp');

  // 5. MIAMI → CANCÚN (miami-cancun.webp)
  // Visual: Modern passenger aircraft at tropical destination airport, subtle palm trees, turquoise travel atmosphere.
  const img5Svg = `
  <svg width="1200" height="700" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="tropicalGrad" x1="0%" y1="0%" x2="0%" y2="100%">
        <stop offset="0%" stop-color="#0891b2" stop-opacity="0.3" />
        <stop offset="70%" stop-color="#15803d" stop-opacity="0.15" />
        <stop offset="100%" stop-color="#064e3b" stop-opacity="0.6" />
      </linearGradient>
    </defs>
    <rect width="1200" height="700" fill="url(#tropicalGrad)" />
    <!-- Distant Palm Tree Silhouettes on right corner -->
    <path d="M 1120 700 Q 1110 580 1080 500 M 1080 500 Q 1050 480 1000 510 M 1080 500 Q 1120 470 1160 490 M 1080 500 Q 1090 440 1060 410 M 1080 500 Q 1140 450 1170 430" stroke="#064e3b" stroke-width="4" stroke-linecap="round" fill="none" opacity="0.4" />
  </svg>`;

  await sharp(realAirplaneJpg)
    .extract({ left: 0, top: 0, width: 1100, height: 640 })
    .resize(1200, 700, { fit: 'cover' })
    .modulate({ brightness: 1.05, saturation: 1.3 })
    .composite([
      { input: Buffer.from(img5Svg), blend: 'over' }
    ])
    .webp({ quality: 90 })
    .toFile(path.join(routesDir, 'miami-cancun.webp'));
  console.log('✓ Created /public/images/routes/miami-cancun.webp');

  // 6. LOS ANGELES → CABO SAN LUCAS (los-angeles-cabo.webp)
  // Visual: Commercial airplane flying above clouds with warm purple/pink sunset lighting, cinematic aviation photography.
  const img6Svg = `
  <svg width="1200" height="700" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <linearGradient id="twilightGrad" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="#7e22ce" stop-opacity="0.5" />
        <stop offset="50%" stop-color="#be185d" stop-opacity="0.4" />
        <stop offset="100%" stop-color="#1e1b4b" stop-opacity="0.8" />
      </linearGradient>
    </defs>
    <rect width="1200" height="700" fill="url(#twilightGrad)" />
    <!-- Pink twilight horizon glow -->
    <ellipse cx="600" cy="400" rx="500" ry="180" fill="#f472b6" opacity="0.25" />
  </svg>`;

  await sharp(takeoffAirplaneJpg)
    .resize(1200, 700, { fit: 'cover', position: 'bottom' })
    .modulate({ brightness: 0.95, saturation: 1.35 })
    .composite([
      { input: Buffer.from(img6Svg), blend: 'over' }
    ])
    .webp({ quality: 90 })
    .toFile(path.join(routesDir, 'los-angeles-cabo.webp'));
  console.log('✓ Created /public/images/routes/los-angeles-cabo.webp');

  console.log('\nAll 6 WebP aviation photography route images successfully created in /public/images/routes/!');
}

createWebpImages().catch(err => {
  console.error('Error generating images:', err);
  process.exit(1);
});
