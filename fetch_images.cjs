const fs = require('fs');
const https = require('https');
const path = require('path');

const mapTitle = {
  'kadesh': 'Battle of Kadesh',
  'megiddo': 'Battle of Megiddo (15th century BC)',
  'marathon': 'Battle of Marathon',
  'thermopylae': 'Battle of Thermopylae',
  'salamis': 'Battle of Salamis',
  'plataea': 'Battle of Plataea',
  'leuctra': 'Battle of Leuctra',
  'chaeronea': 'Battle of Chaeronea (338 BC)',
  'granicus': 'Battle of the Granicus',
  'issus': 'Battle of Issus',
  'gaugamela': 'Battle of Gaugamela',
  'hydaspes': 'Battle of the Hydaspes',
  'ipsus': 'Battle of Ipsus',
  'heraclea': 'Battle of Heraclea',
  'cannae': 'Battle of Cannae',
  'zama': 'Battle of Zama',
  'pydna': 'Battle of Pydna',
  'alesia': 'Battle of Alesia',
  'pharsalus': 'Battle of Pharsalus',
  'philippi': 'Battle of Philippi',
  'actium': 'Battle of Actium',
  'teutoburg': 'Battle of the Teutoburg Forest',
  'chalon': 'Battle of the Catalaunian Plains',
  'lepanto': 'Battle of Lepanto',
  'sekigahara': 'Battle of Sekigahara',
  'vienna_1683': 'Battle of Vienna',
  'yorktown': 'Siege of Yorktown',
  'austerlitz': 'Battle of Austerlitz',
  'trafalgar': 'Battle of Trafalgar',
  'borodino': 'Battle of Borodino',
  'leipzig': 'Battle of Leipzig',
  'waterloo': 'Battle of Waterloo',
  'tours': 'Battle of Tours',
  'hastings': 'Battle of Hastings',
  'hattin': 'Battle of Hattin',
  'arsuf': 'Battle of Arsuf',
  'agincourt': 'Battle of Agincourt',
  'tannenberg': 'Battle of Grunwald',
  'varna': 'Battle of Varna',
  'dara': 'Battle of Dara',
  'yarmouk': 'Battle of Yarmouk',
  'kleidion': 'Battle of Kleidion',
  'manzikert': 'Battle of Manzikert',
  'myriokephalon': 'Battle of Myriokephalon',
  'constantinople_1453': 'Fall of Constantinople',
  'dien_bien_phu': 'Battle of Dien Bien Phu',
  'six_day_war': 'Six-Day War',
  'tet_offensive': 'Tet Offensive',
  'marne': 'First Battle of the Marne',
  'tannenberg_ww1': 'Battle of Tannenberg',
  'gallipoli': 'Gallipoli campaign',
  'verdun': 'Battle of Verdun',
  'somme': 'Battle of the Somme',
  'poland_1939': 'Invasion of Poland',
  'france_1940': 'Battle of France',
  'britain_1940': 'Battle of Britain',
  'midway': 'Battle of Midway',
  'stalingrad': 'Battle of Stalingrad',
  'd_day': 'Normandy landings',
  'pearl_harbor': 'Attack on Pearl Harbor',
  'el_alamein': 'Second Battle of El Alamein',
  'kursk': 'Battle of Kursk',
  'berlin': 'Battle of Berlin',
  'barbarossa': 'Operation Barbarossa',
  'guadalcanal': 'Guadalcanal campaign',
  'moscow': 'Battle of Moscow',
  'bulge': 'Battle of the Bulge',
  'iwo_jima': 'Battle of Iwo Jima',
  'okinawa': 'Battle of Okinawa',
  'market_garden': 'Operation Market Garden',
  'monte_cassino': 'Battle of Monte Cassino',
  'bagration': 'Operation Bagration',
  'philippine_sea': 'Battle of the Philippine Sea'
};

const API_EN = 'https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=thumbnail|original&pithumbsize=1000&redirects=1&format=json&titles=';

async function fetchWikiImageInfo(title) {
  const url = API_EN + encodeURIComponent(title);
  return new Promise((resolve) => {
    https.get(url, { headers: { 'User-Agent': 'WikiImageFetcher/1.0' } }, (res) => {
      let data = '';
      res.on('data', chunk => data += chunk);
      res.on('end', () => {
        try {
          const json = JSON.parse(data);
          const pages = Object.values(json.query.pages);
          if (pages.length > 0) {
            const p = pages[0];
            if (p.thumbnail) {
                resolve(p.thumbnail.source);
            } else if (p.original) {
                resolve(p.original.source);
            } else {
                resolve(null);
            }
          } else {
            resolve(null);
          }
        } catch (e) {
          resolve(null);
        }
      });
    }).on('error', () => resolve(null));
  });
}

async function processFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  const regex = /id:\s*'([^']+)'(?:.|\n)*?image:\s*'([^']+)'/g;
  let match;
  let matches = [];
  while ((match = regex.exec(content)) !== null) {
      matches.push({ id: match[1], fullMatch: match[0], oldImageUrl: match[2] });
  }

  for (const m of matches) {
      const enTitle = mapTitle[m.id];
      if (enTitle) {
          console.log(`Fetching image for ${m.id} (${enTitle})...`);
          const imageUrl = await fetchWikiImageInfo(enTitle);
          if (imageUrl) {
              console.log(`Found: ${imageUrl}`);
              content = content.replace(m.oldImageUrl, imageUrl);
          } else {
              console.log(`Not found for ${m.id}`);
          }
      }
  }
  fs.writeFileSync(filePath, content);
}

async function run() {
  const dirs = fs.readdirSync('./src/data/eras');
  for (const file of dirs) {
    if (file.endsWith('.ts')) {
        console.log(`Processing ${file}`);
        await processFile(path.join('./src/data/eras', file));
    }
  }
  console.log("Done");
}

run();
