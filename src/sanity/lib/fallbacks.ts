import type { TestimonialItem } from '@/components/TestimonialsCarousel';
import defaultContent from './defaultContent.json';
import type {
  AcademicStageData,
  AdmissionDocChecklistData,
  ComplianceDocItem,
  DailyScheduleData,
  FacilityData,
  FaqData,
  GalleryCategoryGroup,
  HomePreviewPhoto,
  NoticeItem,
  SiteSettingsData,
} from './types';

export const DEFAULT_SITE_SETTINGS: SiteSettingsData =
  defaultContent.siteSettings as SiteSettingsData;
export const DEFAULT_NOTICES: NoticeItem[] = defaultContent.notices;
export const DEFAULT_COMPLIANCE_DOCUMENTS: ComplianceDocItem[] =
  defaultContent.complianceDocuments as ComplianceDocItem[];
export const DEFAULT_GALLERY_GROUPS: GalleryCategoryGroup[] =
  defaultContent.galleryGroups as GalleryCategoryGroup[];
export const DEFAULT_HOME_GALLERY_PREVIEW: HomePreviewPhoto[] =
  defaultContent.homeGalleryPreview;
export const DEFAULT_TESTIMONIALS: TestimonialItem[] = defaultContent.testimonials;
export const DEFAULT_FACILITIES: FacilityData[] = defaultContent.facilities;
export const DEFAULT_ACADEMIC_STAGES: AcademicStageData[] =
  defaultContent.academicStages;
export const DEFAULT_FAQS: FaqData[] = defaultContent.faqs;
export const DEFAULT_DAILY_SCHEDULE: DailyScheduleData[] =
  defaultContent.dailySchedule;
export const DEFAULT_ADMISSION_DOC_CHECKLIST: AdmissionDocChecklistData[] =
  defaultContent.admissionDocChecklist;
