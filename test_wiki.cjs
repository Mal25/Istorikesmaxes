const https = require('https');

function fetchWiki(title) {
  const url = 'https://en.wikipedia.org/w/api.php?action=query&prop=pageimages&piprop=thumbnail|original&pithumbsize=1000&redirects=1&format=json&titles=' + encodeURIComponent(title);
  https.get(url, { headers: { 'User-Agent': 'WikiFetcher/1.0' } }, (res) => {
    let data = '';
    res.on('data', chunk => data += chunk);
    res.on('end', () => console.log(JSON.stringify(JSON.parse(data), null, 2)));
  });
}
fetchWiki('Battle of Gaugamela');
