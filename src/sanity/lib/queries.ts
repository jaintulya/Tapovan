import { groq } from 'next-sanity';

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  schoolName,
  affiliationNumber,
  schoolCode,
  affiliationStatusText,
  trustName,
  principalName,
  principalPhone,
  officePhone,
  whatsappNumber,
  officialEmail,
  campusAddress,
  officeHours,
  landAreaText,
  landAreaShort,
  admissionsSession,
  academicDocsSession,
  manageCatalogFromSanity,
  enquiryUrl,
  instagramUrl,
  facebookUrl,
  mapsUrl,
  heroBadge,
  heroHeadline,
  heroAccentLine,
  heroSubtitle,
  heroHighlights[]{title, subtitle, mobileTitle, mobileSubtitle},
  visionHeading,
  visionSummary,
  coreValues[]{homeTitle, homeSubtitle, aboutTitle, aboutSubtitle, desc},
  homeFacilityHighlights[]{title, spec, desc},
  aboutIntroHeadline,
  aboutMottoQuote,
  aboutPillars[]{title, desc},
  aboutGovernanceDesc,
  schoolTimings[]{label, value},
  schoolHouses[]{name, virtue},
  schoolActivityPillars[]{title, desc},
  admissionEligibility[]{label, value, desc},
  admissionSteps[]{num, title, desc, ctaType},
  admissionFeeHeading,
  admissionFeePolicy,
  facilitiesHeading,
  homeHeroPoster,
  homeVisionImage,
  aboutBannerImage,
  aboutCampusImage,
  academicsBannerImage,
  academicsMentorshipImage,
  academicsReadingImage,
  academicsPresentationImage,
  facilitiesBannerImage,
  schoolLifeBannerImage,
  schoolLifeYogaImage,
  schoolLifeParadeImage,
  schoolLifePrayerImage,
  galleryBannerImage,
  disclosureBannerImage,
  admissionsBannerImage,
  contactBannerImage
}`;

export const catalogManagedQuery = groq`*[_type == "siteSettings"][0].manageCatalogFromSanity == true`;

export const noticesQuery = groq`*[_type == "notice" && isActive != false] | order(order asc, _createdAt desc){
  _id,
  title,
  message,
  linkLabel,
  linkUrl
}`;

export const complianceDocumentsQuery = groq`*[_type == "complianceDocument"] | order(order asc, _createdAt asc){
  _id,
  docKey,
  title,
  group,
  category,
  description,
  "fileUrl": pdfFile.asset->url,
  externalUrl,
  isVisible
}`;

export const galleryPhotosQuery = groq`*[_type == "galleryPhoto"] | order(order asc, _createdAt desc){
  _id,
  photoKey,
  title,
  category,
  image,
  imageNote,
  showOnHomepage,
  isVisible
}`;

export const testimonialsQuery = groq`*[_type == "testimonial"] | order(order asc, _createdAt desc){
  name,
  role,
  quote,
  initials,
  avatarBg
}`;

export const facilitiesQuery = groq`*[_type == "facility"] | order(order asc, _createdAt asc){
  _id,
  facilityKey,
  title,
  category,
  image,
  imageNote,
  desc,
  specs,
  isVisible
}`;

export const academicStagesQuery = groq`*[_type == "academicStage"] | order(order asc, _createdAt asc){
  tabLabel,
  range,
  classes,
  homeTitle,
  age,
  focus,
  desc,
  subjects,
  accentGold
}`;

export const faqItemsQuery = groq`*[_type == "faqItem"] | order(order asc, _createdAt asc){
  question,
  answer
}`;

export const dailyScheduleQuery = groq`*[_type == "dailyScheduleItem"] | order(order asc, _createdAt asc){
  time,
  title,
  desc,
  tag
}`;

export const admissionChecklistQuery = groq`*[_type == "admissionDocumentItem"] | order(order asc, _createdAt asc){
  title,
  desc
}`;
