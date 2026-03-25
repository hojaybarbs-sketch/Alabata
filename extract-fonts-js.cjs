const fs = require('fs');
const js = fs.readFileSync('output.js', 'utf8');
const uniqueFonts = new Set();
const fonts = js.match(/font-[a-zA-Z0-9-]+/g);
if (fonts) fonts.forEach(f => uniqueFonts.add(f));
console.log('Tailwind Font Classes in JS:', Array.from(uniqueFonts));
