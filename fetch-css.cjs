const https = require('https');
const fs = require('fs');

https.get('https://creative-agency-42.aura.build/assets/index-Bv3txfmD.css', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    fs.writeFileSync('output.css', data);
    console.log('Saved to output.css');
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
