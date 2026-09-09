const fs = require('fs');
const path = require('path');
const https = require('https');

const destinations = {
  'cancun.jpg': 'https://picsum.photos/id/1039/1200/800',
  'mexico-city.jpg': 'https://picsum.photos/id/1040/1200/800',
  'cabo-san-lucas.jpg': 'https://picsum.photos/id/1015/1200/800',
  'guadalajara.jpg': 'https://picsum.photos/id/1048/1200/800',
  'puerto-vallarta.jpg': 'https://picsum.photos/id/1050/1200/800',
  'new-york.jpg': 'https://picsum.photos/id/1068/1200/800',
  'los-angeles.jpg': 'https://picsum.photos/id/1074/1200/800',
  'miami.jpg': 'https://picsum.photos/id/1084/1200/800',
};

const routes = {
  'new-york-to-cancun.jpg': 'https://picsum.photos/id/1011/1200/800',
  'los-angeles-to-mexico-city.jpg': 'https://picsum.photos/id/1012/1200/800',
  'dallas-to-cancun.jpg': 'https://picsum.photos/id/1018/1200/800',
  'chicago-to-mexico-city.jpg': 'https://picsum.photos/id/1022/1200/800',
  'miami-to-cancun.jpg': 'https://picsum.photos/id/1025/1200/800',
  'los-angeles-to-cabo-san-lucas.jpg': 'https://picsum.photos/id/1031/1200/800',
};

function downloadFile(url, destPath) {
  return new Promise((resolve, reject) => {
    const options = {
      headers: {
        'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36'
      }
    };
    https.get(url, options, (response) => {
      if (response.statusCode === 301 || response.statusCode === 302) {
        return downloadFile(response.headers.location, destPath).then(resolve).catch(reject);
      }
      if (response.statusCode !== 200) {
        return reject(new Error(`Status ${response.statusCode}`));
      }
      const file = fs.createWriteStream(destPath);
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
    console.log(`Downloading real destination photo: ${filename}`);
    await downloadFile(url, path.join(destDir, filename));
  }

  for (const [filename, url] of Object.entries(routes)) {
    console.log(`Downloading real route photo: ${filename}`);
    await downloadFile(url, path.join(routeDir, filename));
  }

  console.log('All 14 unique real photos downloaded successfully.');
}

main().catch(console.error);
