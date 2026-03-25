const https = require('https');

https.get('https://creative-agency-42.aura.build/', (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', () => {
    const fontLinks = data.match(/<link[^>]*href="[^"]*fonts\.googleapis\.com[^"]*"[^>]*>/g);
    console.log('Google Fonts Links:', fontLinks);
    
    const styleTags = data.match(/<style[^>]*>[\s\S]*?<\/style>/g);
    if (styleTags) {
      styleTags.forEach(tag => {
        const fontFamilies = tag.match(/font-family:[^;}]*/g);
        if (fontFamilies) {
          console.log('Inline Font Families:', fontFamilies);
        }
      });
    }
    
    const classNames = data.match(/class="[^"]*font-[^"]*"/g);
    if (classNames) {
      const uniqueFonts = new Set();
      classNames.forEach(c => {
        const fonts = c.match(/font-[a-zA-Z0-9-]+/g);
        if (fonts) fonts.forEach(f => uniqueFonts.add(f));
      });
      console.log('Tailwind Font Classes:', Array.from(uniqueFonts));
    }
    
    const inlineStyles = data.match(/style="[^"]*font-family[^"]*"/g);
    if (inlineStyles) {
      console.log('Inline Styles Font Families:', inlineStyles);
    }
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});
