const https = require('https');
const fs = require('fs');

https.get('https://creative-agency-42.aura.build/assets/index-DgWpQBa7.js', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    fs.writeFileSync('output.js', data);
    console.log('Saved to output.js');
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
