const puppeteer = require('puppeteer-core');
const path = require('path');
(async () => {
  const browser = await puppeteer.launch({
    executablePath: '/usr/bin/google-chrome',
    headless: 'new',
    args: ['--no-sandbox','--disable-dev-shm-usage','--font-render-hinting=none','--force-device-scale-factor=1']
  });
  const url = 'file://' + path.resolve('index.html');
  const shots = [
    { name:'desk-hero',  w:1440, h:900 },
    { name:'mob-hero',   w:390,  h:844 }
  ];
  for (const s of shots) {
    const page = await browser.newPage();
    await page.setViewport({ width:s.w, height:s.h, deviceScaleFactor:1 });
    await page.goto(url, { waitUntil:'networkidle0', timeout:60000 });
    await page.evaluate(() => document.fonts.ready);
    await new Promise(r => setTimeout(r, 1600));
    await page.screenshot({ path:`shots/${s.name}.png` });
    // work index
    await page.evaluate(() => { const el=document.querySelector('#work'); window.scrollTo(0, el.offsetTop + 10); });
    await new Promise(r => setTimeout(r, 900));
    await page.screenshot({ path:`shots/${s.name.replace('hero','work')}.png` });
    // rows lower
    await page.evaluate(() => { const el=document.querySelectorAll('.row')[6]; window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 90); });
    await new Promise(r => setTimeout(r, 700));
    await page.screenshot({ path:`shots/${s.name.replace('hero','rows')}.png` });
    // about
    await page.evaluate(() => { const el=document.querySelector('#about') || document.querySelector('.about'); if(el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 80); });
    await new Promise(r => setTimeout(r, 800));
    await page.screenshot({ path:`shots/${s.name.replace('hero','about')}.png` });
    // close
    await page.evaluate(() => { const el=document.querySelector('#contact'); window.scrollTo(0, el.offsetTop + 10); });
    await new Promise(r => setTimeout(r, 900));
    await page.screenshot({ path:`shots/${s.name.replace('hero','close')}.png` });
    // logos
    await page.evaluate(() => { const cards=document.querySelectorAll('.logo-card'); const el=cards.length?cards[0]:null; if(el) window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 160); });
    await new Promise(r => setTimeout(r, 800));
    await page.screenshot({ path:`shots/${s.name.replace('hero','logos')}.png` });
    // footer
    await page.evaluate(() => { window.scrollTo(0, document.body.scrollHeight); });
    await new Promise(r => setTimeout(r, 700));
    await page.screenshot({ path:`shots/${s.name.replace('hero','footer')}.png` });
    // menu
    await page.evaluate(() => { window.scrollTo(0,0); document.getElementById('menuOpen').click(); });
    await new Promise(r => setTimeout(r, 900));
    await page.screenshot({ path:`shots/${s.name.replace('hero','menu')}.png` });
    const errs = await page.evaluate(() => window.__errs || []);
    console.log(s.name, 'ok', JSON.stringify(errs));
    await page.close();
  }
  await browser.close();
})().catch(e => { console.error('FAIL', e.message); process.exit(1); });
