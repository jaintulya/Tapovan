import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const projectRoot = path.resolve(__dirname, '..');

const contentPath = path.join(projectRoot, 'src', 'sanity', 'lib', 'defaultContent.json');
const publicDir = path.join(projectRoot, 'public');
const seedDir = path.join(projectRoot, 'sanity-seed');
const seedImagesDir = path.join(seedDir, 'images');
const seedFilesDir = path.join(seedDir, 'files');

const data = JSON.parse(fs.readFileSync(contentPath, 'utf8'));

fs.rmSync(seedDir, { recursive: true, force: true });
fs.mkdirSync(seedImagesDir, { recursive: true });
fs.mkdirSync(seedFilesDir, { recursive: true });

function stageAsset(webPath, kind) {
  const relFromPublic = webPath.replace(/^\/+/, '');
  const srcFile = path.join(publicDir, relFromPublic);
  if (!fs.existsSync(srcFile)) {
    throw new Error(`Missing source asset on disk: ${srcFile}`);
  }
  const fileName = path.basename(srcFile);
  const destDir = kind === 'image' ? seedImagesDir : seedFilesDir;
  const destFolder = kind === 'image' ? 'images' : 'files';
  fs.copyFileSync(srcFile, path.join(destDir, fileName));
  return { _sanityAsset: `${kind}@file://./${destFolder}/${fileName}` };
}

const IMAGE_SETTINGS_KEYS = [
  'homeHeroPoster',
  'homeVisionImage',
  'aboutBannerImage',
  'aboutCampusImage',
  'academicsBannerImage',
  'academicsMentorshipImage',
  'academicsReadingImage',
  'academicsPresentationImage',
  'facilitiesBannerImage',
  'schoolLifeBannerImage',
  'schoolLifeYogaImage',
  'schoolLifeParadeImage',
  'schoolLifePrayerImage',
  'galleryBannerImage',
  'disclosureBannerImage',
  'admissionsBannerImage',
  'contactBannerImage',
];

const docs = [];

const SETTINGS_ARRAY_KEYS = [
  'heroHighlights',
  'coreValues',
  'homeFacilityHighlights',
  'aboutPillars',
  'schoolTimings',
  'schoolHouses',
  'schoolActivityPillars',
  'admissionEligibility',
  'admissionSteps',
];

// 1. Singleton Site Settings (with manageCatalogFromSanity enabled once seeded)
const settingsDoc = {
  _id: 'siteSettings',
  _type: 'siteSettings',
  ...data.siteSettings,
  manageCatalogFromSanity: true,
};
for (const arrKey of SETTINGS_ARRAY_KEYS) {
  if (Array.isArray(data.siteSettings[arrKey])) {
    settingsDoc[arrKey] = data.siteSettings[arrKey].map((item, idx) => ({
      _key: `${arrKey}-${idx + 1}`,
      ...item,
    }));
  }
}
for (const imgKey of IMAGE_SETTINGS_KEYS) {
  settingsDoc[imgKey] = stageAsset(data.siteSettings[imgKey], 'image');
}
docs.push(settingsDoc);

// 2. Announcement Ticker Notices
data.notices.forEach((notice, idx) => {
  docs.push({
    _id: `seed-notice-${idx + 1}`,
    _type: 'notice',
    title: notice.title || undefined,
    message: notice.message,
    linkLabel: notice.linkLabel || undefined,
    linkUrl: notice.linkUrl || undefined,
    isActive: true,
    order: idx + 1,
  });
});

// 3. Compliance & Academic PDFs
data.complianceDocuments.forEach((doc, idx) => {
  docs.push({
    _id: `seed-doc-${doc.docKey || idx + 1}`,
    _type: 'complianceDocument',
    title: doc.title,
    docKey: doc.docKey,
    group: doc.group,
    category: doc.category,
    description: doc.desc || undefined,
    pdfFile: stageAsset(doc.href, 'file'),
    isVisible: true,
    order: idx + 1,
  });
});

// 4. Gallery Photos
let galleryOrder = 0;
data.galleryGroups.forEach((group) => {
  group.photos.forEach((photo) => {
    galleryOrder += 1;
    docs.push({
      _id: `seed-gallery-${photo.id}`,
      _type: 'galleryPhoto',
      photoKey: photo.id,
      title: photo.title,
      category: photo.category,
      image: stageAsset(photo.src, 'image'),
      imageNote: photo.imageNote || undefined,
      showOnHomepage: Boolean(photo.showOnHomepage),
      isVisible: true,
      order: galleryOrder,
    });
  });
});

// 5. Parent Testimonials
data.testimonials.forEach((t, idx) => {
  docs.push({
    _id: `seed-testimonial-${idx + 1}`,
    _type: 'testimonial',
    name: t.name,
    role: t.role,
    quote: t.quote,
    initials: t.initials,
    avatarBg: t.avatarBg,
    order: idx + 1,
  });
});

// 6. Campus Facilities
data.facilities.forEach((fac, idx) => {
  docs.push({
    _id: `seed-facility-${fac.id}`,
    _type: 'facility',
    facilityKey: fac.id,
    title: fac.title,
    category: fac.category,
    image: stageAsset(fac.image, 'image'),
    imageNote: fac.imageNote || undefined,
    desc: fac.desc,
    specs: fac.specs,
    isVisible: true,
    order: idx + 1,
  });
});

// 7. Academic Stages
data.academicStages.forEach((stg, idx) => {
  docs.push({
    _id: `seed-stage-${idx + 1}`,
    _type: 'academicStage',
    tabLabel: stg.tabLabel,
    range: stg.range,
    classes: stg.classes,
    homeTitle: stg.homeTitle,
    age: stg.age,
    focus: stg.focus,
    desc: stg.desc,
    subjects: stg.subjects,
    accentGold: Boolean(stg.accentGold),
    order: idx + 1,
  });
});

// 8. Daily Schedule Items
data.dailySchedule.forEach((item, idx) => {
  docs.push({
    _id: `seed-schedule-${idx + 1}`,
    _type: 'dailyScheduleItem',
    time: item.time,
    title: item.title,
    desc: item.desc,
    tag: item.tag || undefined,
    order: idx + 1,
  });
});

// 9. Admissions FAQs
data.faqs.forEach((faq, idx) => {
  docs.push({
    _id: `seed-faq-${idx + 1}`,
    _type: 'faqItem',
    question: faq.q,
    answer: faq.a,
    order: idx + 1,
  });
});

// 10. Admission Document Checklist
data.admissionDocChecklist.forEach((item, idx) => {
  docs.push({
    _id: `seed-checklist-${idx + 1}`,
    _type: 'admissionDocumentItem',
    title: item.title,
    desc: item.desc,
    order: idx + 1,
  });
});

const ndjson = docs.map((d) => JSON.stringify(d)).join('\n') + '\n';
fs.writeFileSync(path.join(seedDir, 'data.ndjson'), ndjson, 'utf8');

const imgCount = fs.readdirSync(seedImagesDir).length;
const pdfCount = fs.readdirSync(seedFilesDir).length;

console.log(`Built Sanity seed bundle in ./sanity-seed:`);
console.log(`- Documents: ${docs.length}`);
console.log(`- Staged images: ${imgCount}`);
console.log(`- Staged PDF files: ${pdfCount}`);

if (process.argv.includes('--import')) {
  const envLocalPath = path.join(projectRoot, '.env.local');
  const childEnv = { ...process.env };
  if (fs.existsSync(envLocalPath)) {
    const lines = fs.readFileSync(envLocalPath, 'utf8').split(/\r?\n/);
    for (const line of lines) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const eq = trimmed.indexOf('=');
      if (eq === -1) continue;
      const k = trimmed.slice(0, eq).trim();
      const v = trimmed.slice(eq + 1).trim();
      if (k && !childEnv[k]) childEnv[k] = v;
    }
  }
  const dataset = childEnv.NEXT_PUBLIC_SANITY_DATASET || 'production';
  const modeFlag = process.argv.includes('--replace') ? '--replace' : '--missing';
  console.log(`\nImporting into Sanity dataset "${dataset}" (${modeFlag})...`);
  execSync(`npx sanity dataset import sanity-seed ${dataset} ${modeFlag}`, {
    cwd: projectRoot,
    env: childEnv,
    stdio: 'inherit',
  });
}
