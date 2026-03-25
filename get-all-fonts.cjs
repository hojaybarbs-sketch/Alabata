const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.goto('https://creative-agency-42.aura.build/', { waitUntil: 'networkidle0' });
  
  const fonts = await page.evaluate(() => {
    const elements = Array.from(document.querySelectorAll('*'));
    const fontSet = new Set();
    elements.forEach(el => {
      const font = window.getComputedStyle(el).fontFamily;
      if (font) fontSet.add(font);
    });
    return Array.from(fontSet);
  });
  
  console.log('All Computed Fonts:', fonts);
  await browser.close();
})();
