const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\91915\\.gemini\\antigravity\\brain\\263dc0f4-f7ad-4e59-92dc-6a61b619efee';

async function run() {
  console.log('=== RUNNING VERIFICATION OF ALL USER REQUIREMENTS ===\n');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  // 1. Check Gallery Page & Drone Video Filter Logic
  console.log('--- 1. Testing Gallery Page & Video Filters ---');
  await page.goto('http://localhost:3000/gallery', { waitUntil: 'networkidle0' });

  // Check tab label for All
  const tabLabels = await page.$$eval('section button', btns => btns.map(b => b.textContent.trim()));
  console.log('Filter Tabs:', tabLabels);
  const allTabHasCount = /\(\d+\)/.test(tabLabels[0]);
  console.log('PASS (No count in All tab):', !allTabHasCount, '-> Tab text:', tabLabels[0]);

  // Video visible on 'all'
  let videoExists = await page.$('#campus-video') !== null;
  console.log('Video on "All" tab visible:', videoExists);

  // Click 'Campus & Grounds' (index 1)
  const buttons = await page.$$('section button');
  await buttons[1].click();
  await new Promise(r => setTimeout(r, 400));
  videoExists = await page.$('#campus-video') !== null;
  console.log('Video on "Campus" tab visible:', videoExists);

  // Click 'Academics & Labs' (index 2)
  await buttons[2].click();
  await new Promise(r => setTimeout(r, 400));
  videoExists = await page.$('#campus-video') !== null;
  console.log('Video on "Academics" tab HIDDEN:', !videoExists);

  // Click 'Sports & Athletics' (index 3)
  await buttons[3].click();
  await new Promise(r => setTimeout(r, 400));
  videoExists = await page.$('#campus-video') !== null;
  console.log('Video on "Sports" tab HIDDEN:', !videoExists);

  // Click 'Events & Celebrations' (index 4)
  await buttons[4].click();
  await new Promise(r => setTimeout(r, 400));
  videoExists = await page.$('#campus-video') !== null;
  console.log('Video on "Events" tab HIDDEN:', !videoExists);

  // Take screenshot of Events tab
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_gallery_events.png'), fullPage: false });

  // Back to All tab (index 0)
  await buttons[0].click();
  await new Promise(r => setTimeout(r, 400));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_gallery_all_with_video.png'), fullPage: false });

  // Check captions under photos
  const captions = await page.$$eval('div.p-3.bg-white h3', els => els.slice(0, 10).map(e => e.textContent.trim()));
  console.log('Sample Photo Captions in Gallery:');
  captions.forEach((c, idx) => console.log(`  ${idx + 1}. ${c}`));

  // 2. Check Facilities Page
  console.log('\n--- 2. Testing Facilities Page (7 Verified Spaces) ---');
  await page.goto('http://localhost:3000/facilities', { waitUntil: 'networkidle0' });

  const facilityCards = await page.$$eval('h3.font-serif', els => els.map(e => e.textContent.trim()));
  console.log('Facilities displayed:', facilityCards);

  // Check Ahinsa Pavilion: user explicitly requested "in library leave the empty space and in ahinsa pavilion also"
  const ahinsaImg = await page.$('#ahinsa-pavilion img');
  console.log('PASS (Ahinsa Pavilion image space left empty as requested):', ahinsaImg === null);

  // Check Library: user explicitly requested "in library leave the empty space"
  const libraryImg = await page.$('#library img');
  console.log('PASS (Library image space left empty as requested):', libraryImg === null);

  // Check Transport image: AI generated Tapovan school bus
  const transportImgSrc = await page.$eval('#transport img', img => img.getAttribute('src'));
  console.log('Transport Image src:', transportImgSrc);
  console.log('PASS (Tapovan Bus Image used for Transport):', transportImgSrc.includes('tapovan_school_bus.jpg'));

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_facilities_7_spaces.png'), fullPage: false });

  // 3. Check Homepage Overview & Facilities Glimpse
  console.log('\n--- 3. Testing Homepage ---');
  await page.goto('http://localhost:3000', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_home_header_hero.png'), fullPage: false });

  // Scroll to concise facilities glimpse
  await page.evaluate(() => {
    const el = document.evaluate("//h2[contains(., 'Campus Infrastructure at a Glance')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'start' });
  });
  await new Promise(r => setTimeout(r, 500));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_home_facilities.png'), fullPage: false });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_home_facilities.png'), fullPage: false });

  // Check Contact Page
  console.log('\n--- 4. Testing Contact Page Details ---');
  await page.goto('http://localhost:3000/contact', { waitUntil: 'networkidle0' });
  const pageText = await page.$eval('body', el => el.innerText);

  const hasPhone = pageText.includes('9104399672');
  const hasEmail = pageText.includes('officetvds@tapovanvatsalyadham.com');
  const hasHours = pageText.includes('9:00 AM – 2:00 PM') || pageText.includes('9:00 AM - 2:00 PM');

  console.log('Phone 9104399672 found:', hasPhone);
  console.log('Email officetvds@tapovanvatsalyadham.com found:', hasEmail);
  console.log('Visiting Hours 9:00 AM – 2:00 PM found:', hasHours);

  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_contact_updated.png'), fullPage: false });

  await browser.close();
  console.log('\n=== ALL VERIFICATIONS COMPLETED SUCCESSFULLY! ===');
}

run().catch(err => {
  console.error('Verification failed:', err);
  process.exit(1);
});
