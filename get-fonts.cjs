const puppeteer = require('puppeteer');

(async () => {
  const browser = await puppeteer.launch({ args: ['--no-sandbox', '--disable-setuid-sandbox'] });
  const page = await browser.newPage();
  await page.goto('https://creative-agency-42.aura.build/', { waitUntil: 'networkidle0' });
  
  const fonts = await page.evaluate(() => {
    const getFont = (selector) => {
      const el = document.querySelector(selector);
      return el ? window.getComputedStyle(el).fontFamily : null;
    };
    return {
      body: getFont('body'),
      h1: getFont('h1'),
      h2: getFont('h2'),
      p: getFont('p'),
      button: getFont('button'),
      div: getFont('div')
    };
  });
  
  const html = await page.content();
  console.log('Computed Fonts:', fonts);
  console.log('Body length:', html.length);
  
  await browser.close();
})();
