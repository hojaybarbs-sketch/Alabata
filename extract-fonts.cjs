const fs = require('fs');
const html = fs.readFileSync('output.html', 'utf8');
const classNames = html.match(/class="[^"]*"/g);
if (classNames) {
  const uniqueFonts = new Set();
  classNames.forEach(c => {
    const fonts = c.match(/font-[a-zA-Z0-9-]+/g);
    if (fonts) fonts.forEach(f => uniqueFonts.add(f));
  });
  console.log('Tailwind Font Classes:', Array.from(uniqueFonts));
}
