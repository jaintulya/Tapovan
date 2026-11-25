const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\91915\\.gemini\\antigravity\\brain\\774b713d-4559-4739-8532-1c65d5b29ed2';

async function run() {
  console.log('Starting comprehensive verification...');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();

  // 1. Contact Page Desktop & Mobile
  console.log('1. Checking Contact Page...');
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto('http://localhost:3000/contact', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_contact_desktop.png'), fullPage: false });

  await page.setViewport({ width: 390, height: 844, isMobile: true });
  await page.goto('http://localhost:3000/contact', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_contact_mobile.png'), fullPage: false });

  // 2. Homepage Hero & Values in Practice Card on Mobile
  console.log('2. Checking Homepage Hero & Values Card...');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  
  // Hero quick facts
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_hero_quickfacts.png'), fullPage: false });

  // Scroll to Values Card
  await page.evaluate(() => {
    window.scrollTo({ top: 750, behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_values_card_mobile.png'), fullPage: false });

  // 3. Floating Action Button & Back to Top on Mobile
  console.log('3. Checking Floating Actions (Mobile)...');
  // Scroll down so Back to Top appears
  await page.evaluate(() => {
    window.scrollTo({ top: 1200, behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_fab_closed.png'), fullPage: false });

  // Click FAB to open
  await page.click('button[aria-label*="Contact"]');
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_fab_open_mobile.png'), fullPage: false });

  // 4. Floating Action Button on Desktop
  console.log('4. Checking Floating Actions (Desktop)...');
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    window.scrollTo({ top: 600, behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.click('button[aria-label*="Contact"]');
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_fab_open_desktop.png'), fullPage: false });

  // 5. Campus Facilities on Mobile (Card layout check)
  console.log('5. Checking Campus Facilities Mobile UX...');
  await page.setViewport({ width: 390, height: 844, isMobile: true });
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await page.evaluate(() => {
    const el = document.evaluate("//h2[contains(., 'Campus Facilities')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_campus_facilities_mobile.png'), fullPage: false });

  // 6. Academics Page
  console.log('6. Checking Academics Page...');
  await page.setViewport({ width: 1280, height: 900 });
  await page.goto('http://localhost:3000/academics', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_academics_banner.png'), fullPage: false });
  await page.evaluate(() => {
    window.scrollTo({ top: 500, behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_academics_pedagogy.png'), fullPage: false });

  // 7. About Page
  console.log('7. Checking About Page...');
  await page.goto('http://localhost:3000/about', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_about_banner.png'), fullPage: false });
  await page.evaluate(() => {
    window.scrollTo({ top: 600, behavior: 'instant' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_about_body.png'), fullPage: false });

  // 8. Admissions Page with DSC00006
  console.log('8. Checking Admissions Page...');
  await page.goto('http://localhost:3000/admissions', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_admissions_dsc00006.png'), fullPage: false });

  await browser.close();
  console.log('All screenshots captured successfully!');
}

run().catch(err => {
  console.error('Error during verification:', err);
  process.exit(1);
});
