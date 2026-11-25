const puppeteer = require('puppeteer-core');
const path = require('path');
const fs = require('fs');

const CHROME_PATH = 'C:\\Program Files\\Google\\Chrome\\Application\\chrome.exe';
const ARTIFACT_DIR = 'C:\\Users\\91915\\.gemini\\antigravity\\brain\\263dc0f4-f7ad-4e59-92dc-6a61b619efee';

async function run() {
  console.log('=== VERIFYING LATEST USER FIXES ===');
  const browser = await puppeteer.launch({
    executablePath: CHROME_PATH,
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox', '--disable-gpu']
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1280, height: 900 });

  // 1. Navbar with Admissions route
  console.log('1. Checking Navbar...');
  await page.goto('http://localhost:3000/admissions', { waitUntil: 'networkidle0' });
  const navHeader = await page.$('header');
  if (navHeader) {
    await navHeader.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_navbar_admissions_final.png') });
    console.log('Captured verify_navbar_admissions_final.png');
  }

  // 2. Admissions Page: Required Documents Section
  console.log('2. Checking Admissions Page Layout...');
  await page.evaluate(() => {
    const el = document.evaluate("//h2[contains(., 'Required Documents')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_admissions_documents_fixed.png') });
  console.log('Captured verify_admissions_documents_fixed.png');

  // 3. Admissions Page: Enquiry CTA
  await page.evaluate(() => {
    const el = document.evaluate("//h2[contains(., 'Admission Enquiry')]", document, null, XPathResult.FIRST_ORDERED_NODE_TYPE, null).singleNodeValue;
    if (el) el.scrollIntoView({ behavior: 'instant', block: 'center' });
  });
  await new Promise(r => setTimeout(r, 600));
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_admissions_enquiry_clean.png') });
  console.log('Captured verify_admissions_enquiry_clean.png');

  // 4. Contact Page: Verify No Form
  console.log('3. Checking Contact Page (No Form)...');
  await page.goto('http://localhost:3000/contact', { waitUntil: 'networkidle0' });
  await page.screenshot({ path: path.join(ARTIFACT_DIR, 'verify_contact_no_form_final.png') });
  console.log('Captured verify_contact_no_form_final.png');

  // 5. Check all links on Admissions
  const enquiryHref = await page.$eval('a.btn-accent', el => el.getAttribute('href'));
  console.log('Enquire Now href on Contact:', enquiryHref);

  await browser.close();
  console.log('=== ALL SCREENSHOTS CAPTURED SUCCESSFULLY ===');
}

run().catch(err => {
  console.error('Error running verification:', err);
  process.exit(1);
});
