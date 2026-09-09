const fs = require('fs');
const path = require('path');
const https = require('https');

const destinations = {
  'guadalajara.jpg': 'https://images.unsplash.com/photo-1512813195386-6cf811ad3542?auto=format&fit=crop&w=1200&q=80',
  'puerto-vallarta.jpg': 'https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1200&q=80',
  'new-york.jpg': 'https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80',
  'los-angeles.jpg': 'https://images.unsplash.com/photo-1580655653885-65763b2597d0?auto=format&fit=crop&w=1200&q=80',
  'miami.jpg': 'https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=1200&q=80',
};

const routes = {
  'new-york-to-cancun.jpg': 'https://images.unsplash.com/photo-1540555700478-4be289fbecef?auto=format&fit=crop&w=1200&q=80',
  'los-angeles-to-mexico-city.jpg': 'https://images.unsplash.com/photo-1518105779142-d975f22f1b0a?auto=format&fit=crop&w=1200&q=80',
  'dallas-to-cancun.jpg': 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1200&q=80',
  'chicago-to-mexico-city.jpg': 'https://images.unsplash.com/photo-1436491865332-7a61a109cc05?auto=format&fit=crop&w=1200&q=80',
  'miami-to-cancun.jpg': 'https://images.unsplash.com/photo-1510414842594-a61c69b5ae57?auto=format&fit=crop&w=1200&q=80',
  'los-angeles-to-cabo-san-lucas.jpg': 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1200&q=80',
};

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const file = fs.createWriteStream(destPath);
    https.get(url, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadFile(response.headers.location, destPath).then(resolve).catch(reject);
      }
      response.pipe(file);
      file.on('finish', () => {
        file.close(resolve);
      });
    }).on('error', (err) => {
      fs.unlink(destPath, () => reject(err));
    });
  });
}

async function main() {
  const destDir = path.join(__dirname, '../public/images/destinations');
  const routeDir = path.join(__dirname, '../public/images/routes');

  if (!fs.existsSync(destDir)) fs.mkdirSync(destDir, { recursive: true });
  if (!fs.existsSync(routeDir)) fs.mkdirSync(routeDir, { recursive: true });

  for (const [filename, url] of Object.entries(destinations)) {
    console.log(`Downloading destination: ${filename}`);
    await downloadFile(url, path.join(destDir, filename));
  }

  for (const [filename, url] of Object.entries(routes)) {
    console.log(`Downloading route: ${filename}`);
    await downloadFile(url, path.join(routeDir, filename));
  }

  console.log('All images downloaded successfully.');
}

main().catch(console.error);
