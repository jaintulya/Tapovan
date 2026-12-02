export interface HeroHighlightItem {
  title: string;
  subtitle: string;
  mobileTitle?: string;
  mobileSubtitle?: string;
}

export interface CoreValueItem {
  homeTitle: string;
  homeSubtitle: string;
  aboutTitle: string;
  aboutSubtitle: string;
  desc: string;
}

export interface HomeFacilityHighlightItem {
  title: string;
  spec: string;
  desc: string;
}

export interface TextPairItem {
  title: string;
  desc: string;
}

export interface LabelValueItem {
  label: string;
  value: string;
}

export interface SchoolHouseItem {
  name: string;
  virtue: string;
}

export interface AdmissionEligibilityItem {
  label: string;
  value: string;
  desc: string;
}

export interface AdmissionStepItem {
  num: string;
  title: string;
  desc: string;
  ctaType: 'enquiry' | 'map' | 'none';
}

export interface SiteSettingsData {
  schoolName: string;
  affiliationNumber: string;
  schoolCode: string;
  affiliationStatusText: string;
  trustName: string;
  principalName: string;
  principalPhone: string;
  officePhone: string;
  whatsappNumber: string;
  officialEmail: string;
  campusAddress: string;
  officeHours: string;
  landAreaText: string;
  landAreaShort: string;
  admissionsSession: string;
  academicDocsSession: string;
  manageCatalogFromSanity: boolean;
  enquiryUrl: string;
  instagramUrl: string;
  facebookUrl: string;
  mapsUrl: string;
  // Key Editable Website Copy
  heroBadge: string;
  heroHeadline: string;
  heroAccentLine: string;
  heroSubtitle: string;
  heroHighlights: HeroHighlightItem[];
  visionHeading: string;
  visionSummary: string;
  coreValues: CoreValueItem[];
  homeFacilityHighlights: HomeFacilityHighlightItem[];
  aboutIntroHeadline: string;
  aboutMottoQuote: string;
  aboutPillars: TextPairItem[];
  aboutGovernanceDesc: string;
  schoolTimings: LabelValueItem[];
  schoolHouses: SchoolHouseItem[];
  schoolActivityPillars: TextPairItem[];
  admissionEligibility: AdmissionEligibilityItem[];
  admissionSteps: AdmissionStepItem[];
  admissionFeeHeading: string;
  admissionFeePolicy: string;
  facilitiesHeading: string;
  // Key Editable Website Photos & Banners
  homeHeroPoster: string;
  homeVisionImage: string;
  aboutBannerImage: string;
  aboutCampusImage: string;
  academicsBannerImage: string;
  academicsMentorshipImage: string;
  academicsReadingImage: string;
  academicsPresentationImage: string;
  facilitiesBannerImage: string;
  schoolLifeBannerImage: string;
  schoolLifeYogaImage: string;
  schoolLifeParadeImage: string;
  schoolLifePrayerImage: string;
  galleryBannerImage: string;
  disclosureBannerImage: string;
  admissionsBannerImage: string;
  contactBannerImage: string;
}

export interface NoticeItem {
  id: string;
  title?: string;
  message: string;
  linkLabel?: string;
  linkUrl?: string;
}

export interface ComplianceDocItem {
  id: string;
  docKey?: string;
  title: string;
  href: string;
  group: 'B' | 'C' | 'D' | 'E';
  category: string;
  desc?: string;
}

export interface GalleryPhotoItem {
  id: string;
  photoKey?: string;
  title: string;
  category: 'campus' | 'academics' | 'sports' | 'events';
  src: string;
  imageNote?: string;
  showOnHomepage?: boolean;
}

export interface GalleryCategoryGroup {
  id: 'campus' | 'academics' | 'sports' | 'events';
  title: string;
  badge: string;
  subtitle: string;
  photos: GalleryPhotoItem[];
}

export interface HomePreviewPhoto {
  src: string;
  title: string;
  cat: string;
}

export interface FacilityData {
  id: string;
  title: string;
  category: string;
  image: string;
  imageNote?: string;
  desc: string;
  specs: string[];
}

export interface AcademicStageData {
  tabLabel: string;
  stage: string;
  range: string;
  classes: string;
  homeTitle: string;
  age: string;
  focus: string;
  desc: string;
  subjects: string[];
  accentGold: boolean;
}

export interface FaqData {
  q: string;
  a: string;
}

export interface DailyScheduleData {
  time: string;
  title: string;
  desc: string;
  tag: string;
}

export interface AdmissionDocChecklistData {
  title: string;
  desc: string;
}
