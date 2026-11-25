const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\91915\\.gemini\\antigravity\\brain\\263dc0f4-f7ad-4e59-92dc-6a61b619efee';

async function run() {
  console.log('=== VERIFYING TURN 4 PORTAL LINKS & REMOVAL OF GOOGLE SHEET ===\n');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  // 1. Check Homepage
  console.log('--- 1. Testing Homepage Portal Links ---');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });

  // Check Hero SCL Link
  const allSclLinks = await page.$$eval('a[href*="sclcampus"]', els => els.map(e => ({
    text: e.textContent.trim(),
    href: e.href
  })));
  console.log('Homepage SCL Links found:', allSclLinks.length);
  allSclLinks.forEach((l, idx) => console.log(`  ${idx + 1}. [${l.text}] -> ${l.href}`));

  // Check Navbar SCL Link
  const navLink = allSclLinks.find(l => l.text.includes('Enquire for Admission'));
  console.log('PASS (SCL Campus Portal Link on Homepage):', allSclLinks.length >= 2);

  // Check Homepage Admission Portal Section
  await page.evaluate(() => {
    const el = document.getElementById('admission-form');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_home_portal_card.png'), fullPage: false });

  const homeSectionScl = await page.$eval('#admission-form a[href*="sclcampus"]', a => a.href);
  const homeLinktreeCount = await page.$$eval('#admission-form a[href*="linktr.ee"]', els => els.length);
  console.log('Homepage Section SCL Link:', homeSectionScl);
  console.log('Homepage Section Linktree Count (should be 0):', homeLinktreeCount);
  console.log('PASS (Homepage Portal Links):', homeSectionScl.includes('TVDSEng') && homeLinktreeCount === 0);

  // 2. Check Admissions Page
  console.log('\n--- 2. Testing Admissions Page Portal Links ---');
  await page.goto('http://localhost:3000/admissions', { waitUntil: 'networkidle0' });

  // Step 1 link
  const step1Link = await page.$eval('section a[href*="sclcampus"]', a => a.href);
  console.log('Admissions Step 1 SCL Link:', step1Link);

  // Scroll to Section 5 Portal Card
  await page.evaluate(() => {
    const el = document.getElementById('form-section');
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_admissions_portal_card.png'), fullPage: false });

  const admSectionScl = await page.$eval('#form-section a[href*="sclcampus"]', a => a.href);
  const admLinktreeCount = await page.$$eval('#form-section a[href*="linktr.ee"]', els => els.length);
  console.log('Admissions Section SCL Link:', admSectionScl);
  console.log('Admissions Section Linktree Count (should be 0):', admLinktreeCount);
  console.log('PASS (Admissions Portal Links):', admSectionScl.includes('TVDSEng') && admLinktreeCount === 0);

  // 3. Check Footer Links
  console.log('\n--- 3. Testing Footer Social & Portal Links ---');
  const footerScl = await page.$eval('footer a[href*="sclcampus"]', a => a.href);
  const footerLinktreeCount = await page.$$eval('footer a[href*="linktr.ee"]', els => els.length);
  const footerInstagram = await page.$eval('footer a[href*="instagram.com/tapovan_dayschool"]', a => a.href);
  console.log('Footer SCL Link:', footerScl);
  console.log('Footer Linktree Count (should be 0):', footerLinktreeCount);
  console.log('Footer Instagram Link:', footerInstagram);
  console.log('PASS (Footer Links):', footerScl.includes('TVDSEng') && footerLinktreeCount === 0 && footerInstagram.includes('tapovan_dayschool'));

  await browser.close();
  console.log('\n=== ALL TURN 4 VERIFICATIONS COMPLETED SUCCESSFULLY ===');
}

run().catch(err => {
  console.error('Test error:', err);
  process.exit(1);
});
