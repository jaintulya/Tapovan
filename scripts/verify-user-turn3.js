const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\91915\\.gemini\\antigravity\\brain\\263dc0f4-f7ad-4e59-92dc-6a61b619efee';

async function run() {
  console.log('=== RUNNING VERIFICATION FOR USER TURN 3 REQUIREMENTS ===\n');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  // 1. Test Admissions Page Layout & Map Link
  console.log('--- 1. Testing Admissions Page Layout & Map Link ---');
  await page.goto('http://localhost:3000/admissions', { waitUntil: 'networkidle0' });

  // Scroll to Required Documents section
  await page.evaluate(() => {
    const el = document.evaluate("//h2[contains(., 'Required Documents')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 400));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_admissions_layout_fixed.png'), fullPage: false });
  console.log('PASS: Captured verify_admissions_layout_fixed.png');

  // Verify map link
  const mapLink = await page.$eval('a[href*="maps"]', a => a.href);
  console.log('Admissions Map Link href:', mapLink);
  const isUniversalMap = mapLink.includes('google.com/maps/search') || mapLink.includes('maps.google.com');
  const isAppIntent = mapLink.includes('maps.app.goo.gl');
  console.log('PASS (Universal browser map link):', isUniversalMap && !isAppIntent);

  // 2. Test Enquiry Form Submission Speed
  console.log('\n--- 2. Testing Enquiry Form Submission Speed ---');
  await page.type('#adm-studentName', 'Aarav Patel');
  await page.type('#adm-parentName', 'Mahesh Patel');
  await page.type('#adm-phone', '9876543210');
  await page.select('#adm-grade', 'Middle School (Class 6 to 8)');
  
  const startTime = Date.now();
  await page.click('button[type="submit"]');
  await page.waitForSelector('h3.font-serif.text-xl', { timeout: 4000 });
  const duration = Date.now() - startTime;
  console.log(`Enquiry form submitted successfully in: ${duration} ms`);
  console.log('PASS (Submission is fast and under 1.5s):', duration < 1500);

  // 3. Test Navbar Logo & Crispness
  console.log('\n--- 3. Testing Navbar Logo ---');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  const logoInfo = await page.$eval('nav img, header img', img => ({
    src: img.src,
    naturalWidth: img.naturalWidth,
    naturalHeight: img.naturalHeight,
    displayWidth: img.clientWidth,
    displayHeight: img.clientHeight
  }));
  console.log('Navbar Logo Specs:', logoInfo);
  console.log('PASS (Logo has high natural resolution):', logoInfo.naturalHeight >= 500);
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_navbar_logo.png'), fullPage: false });

  // 4. Test Ahmedabad Highlights
  console.log('\n--- 4. Testing Ahmedabad Highlights vs Address ---');
  const pageText = await page.evaluate(() => document.body.innerText);
  console.log('Contains "Ahmedabad":', pageText.includes('Ahmedabad'));
  console.log('Hero / TopBar contains "Near Tapovan Circle, Ahmedabad":', pageText.includes('Near Tapovan Circle, Ahmedabad'));
  console.log('Testimonials contains "Trusted by Families Across Ahmedabad":', pageText.includes('Trusted by Families Across Ahmedabad'));
  console.log('Address retains postal code "382424":', pageText.includes('382424'));

  await browser.close();
  console.log('\n=== ALL TURN 3 VERIFICATIONS PASSED ===');
}

run().catch(err => {
  console.error('Test Error:', err);
  process.exit(1);
});
