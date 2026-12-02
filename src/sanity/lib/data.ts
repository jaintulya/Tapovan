import type { SanityImageSource } from '@sanity/image-url/lib/types/types';
import type { TestimonialItem } from '@/components/TestimonialsCarousel';
import { projectId } from '../env';
import { client } from './client';
import { urlFor } from './image';
import {
  DEFAULT_ACADEMIC_STAGES,
  DEFAULT_ADMISSION_DOC_CHECKLIST,
  DEFAULT_COMPLIANCE_DOCUMENTS,
  DEFAULT_DAILY_SCHEDULE,
  DEFAULT_FACILITIES,
  DEFAULT_FAQS,
  DEFAULT_GALLERY_GROUPS,
  DEFAULT_HOME_GALLERY_PREVIEW,
  DEFAULT_NOTICES,
  DEFAULT_SITE_SETTINGS,
  DEFAULT_TESTIMONIALS,
} from './fallbacks';
import {
  academicStagesQuery,
  admissionChecklistQuery,
  catalogManagedQuery,
  complianceDocumentsQuery,
  dailyScheduleQuery,
  facilitiesQuery,
  faqItemsQuery,
  galleryPhotosQuery,
  noticesQuery,
  siteSettingsQuery,
  testimonialsQuery,
} from './queries';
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

type SiteSettingsImageKey =
  | 'homeHeroPoster'
  | 'homeVisionImage'
  | 'aboutBannerImage'
  | 'aboutCampusImage'
  | 'academicsBannerImage'
  | 'academicsMentorshipImage'
  | 'academicsReadingImage'
  | 'academicsPresentationImage'
  | 'facilitiesBannerImage'
  | 'schoolLifeBannerImage'
  | 'schoolLifeYogaImage'
  | 'schoolLifeParadeImage'
  | 'schoolLifePrayerImage'
  | 'galleryBannerImage'
  | 'disclosureBannerImage'
  | 'admissionsBannerImage'
  | 'contactBannerImage';

const SITE_IMAGE_KEYS: SiteSettingsImageKey[] = [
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

type SiteSettingsArrayKey =
  | 'heroHighlights'
  | 'coreValues'
  | 'homeFacilityHighlights'
  | 'aboutPillars'
  | 'schoolTimings'
  | 'schoolHouses'
  | 'schoolActivityPillars'
  | 'admissionEligibility'
  | 'admissionSteps';

const SITE_ARRAY_KEYS: SiteSettingsArrayKey[] = [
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

const SITE_STRING_KEYS: (keyof Omit<
  SiteSettingsData,
  'manageCatalogFromSanity' | SiteSettingsImageKey | SiteSettingsArrayKey
>)[] = [
  'schoolName',
  'affiliationNumber',
  'schoolCode',
  'affiliationStatusText',
  'trustName',
  'principalName',
  'principalPhone',
  'officePhone',
  'whatsappNumber',
  'officialEmail',
  'campusAddress',
  'officeHours',
  'landAreaText',
  'landAreaShort',
  'admissionsSession',
  'academicDocsSession',
  'enquiryUrl',
  'instagramUrl',
  'facebookUrl',
  'mapsUrl',
  'heroBadge',
  'heroHeadline',
  'heroAccentLine',
  'heroSubtitle',
  'visionHeading',
  'visionSummary',
  'aboutIntroHeadline',
  'aboutMottoQuote',
  'aboutGovernanceDesc',
  'admissionFeeHeading',
  'admissionFeePolicy',
  'facilitiesHeading',
];

const GALLERY_CATEGORY_LABELS: Record<'campus' | 'academics' | 'sports' | 'events', string> = {
  campus: 'Campus',
  academics: 'Academics',
  sports: 'Sports',
  events: 'Events',
};

async function fetchSanity<T>(query: string): Promise<T | null> {
  if (!projectId || !client) return null;
  try {
    return await client.fetch<T>(query, {}, { next: { revalidate: 60 } });
  } catch {
    return null;
  }
}

function resolveImageUrl(source: SanityImageSource | undefined, width = 1600): string | null {
  if (!source) return null;
  try {
    const built = urlFor(source).width(width).auto('format').url();
    return built || null;
  } catch {
    return null;
  }
}

function deriveInitials(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return 'P';
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
}

export async function getSiteSettings(): Promise<SiteSettingsData> {
  type RawSiteSettings = Partial<
    Record<keyof SiteSettingsData, string | boolean | unknown[] | SanityImageSource>
  >;
  const raw = await fetchSanity<RawSiteSettings>(siteSettingsQuery);
  if (!raw) return DEFAULT_SITE_SETTINGS;

  const merged: SiteSettingsData = { ...DEFAULT_SITE_SETTINGS };

  for (const key of SITE_STRING_KEYS) {
    const val = raw[key];
    if (typeof val === 'string' && val.trim().length > 0) {
      merged[key] = val.trim();
    }
  }

  if (typeof raw.manageCatalogFromSanity === 'boolean') {
    merged.manageCatalogFromSanity = raw.manageCatalogFromSanity;
  }

  for (const key of SITE_ARRAY_KEYS) {
    const val = raw[key];
    if (Array.isArray(val) && val.length > 0) {
      merged[key] = val as never;
    }
  }

  for (const key of SITE_IMAGE_KEYS) {
    const val = raw[key];
    if (val && typeof val === 'object') {
      const resolved = resolveImageUrl(val as SanityImageSource, 1600);
      if (resolved) {
        merged[key] = resolved;
      }
    }
  }

  return merged;
}

export async function getNotices(): Promise<NoticeItem[]> {
  type RawNotice = {
    _id: string;
    title?: string;
    message?: string;
    linkLabel?: string;
    linkUrl?: string;
  };
  const rows = await fetchSanity<RawNotice[]>(noticesQuery);
  if (!rows || rows.length === 0) return DEFAULT_NOTICES;

  const valid = rows
    .filter((r) => Boolean(r.message && r.message.trim()))
    .map((r) => ({
      id: r._id,
      title: r.title?.trim() || undefined,
      message: r.message!.trim(),
      linkLabel: r.linkLabel?.trim() || undefined,
      linkUrl: r.linkUrl?.trim() || undefined,
    }));

  return valid.length > 0 ? valid : DEFAULT_NOTICES;
}

function cloneDefaultDocuments(): ComplianceDocItem[] {
  return DEFAULT_COMPLIANCE_DOCUMENTS.map((d) => ({ ...d }));
}

export async function getComplianceDocuments(): Promise<ComplianceDocItem[]> {
  type RawDoc = {
    _id: string;
    docKey?: string;
    title?: string;
    group?: 'B' | 'C' | 'D' | 'E';
    category?: string;
    description?: string;
    fileUrl?: string;
    externalUrl?: string;
    isVisible?: boolean;
  };
  const [rows, catalogManaged] = await Promise.all([
    fetchSanity<RawDoc[]>(complianceDocumentsQuery),
    fetchSanity<boolean>(catalogManagedQuery),
  ]);
  if (!rows || rows.length === 0) return cloneDefaultDocuments();

  if (catalogManaged) {
    const fullList = rows
      .filter((r) => r.isVisible !== false)
      .map((row): ComplianceDocItem => {
        const fallbackDoc = row.docKey
          ? DEFAULT_COMPLIANCE_DOCUMENTS.find((d) => d.docKey === row.docKey)
          : undefined;
        const href = row.fileUrl || row.externalUrl || fallbackDoc?.href || '';
        return {
          id: row._id,
          docKey: row.docKey || fallbackDoc?.docKey,
          title: row.title?.trim() || fallbackDoc?.title || '',
          href,
          group: row.group || fallbackDoc?.group || 'E',
          category: row.category?.trim() || fallbackDoc?.category || 'Compliance',
          desc: row.description?.trim() ?? fallbackDoc?.desc,
        };
      })
      .filter((item) => Boolean(item.title && item.href));

    return fullList;
  }

  const merged = cloneDefaultDocuments();
  const hiddenIds = new Set<string>();
  const extras: ComplianceDocItem[] = [];

  for (const row of rows) {
    const resolvedHref = row.fileUrl || row.externalUrl;
    const targetIdx = row.docKey
      ? merged.findIndex((d) => d.docKey === row.docKey)
      : -1;

    if (targetIdx !== -1) {
      const existing = merged[targetIdx];
      if (row.isVisible === false) {
        hiddenIds.add(existing.id);
        continue;
      }
      merged[targetIdx] = {
        ...existing,
        id: row._id,
        title: row.title?.trim() || existing.title,
        group: row.group || existing.group,
        category: row.category?.trim() || existing.category,
        desc: row.description?.trim() || existing.desc,
        href: resolvedHref || existing.href,
      };
    } else if (row.isVisible !== false && row.title && resolvedHref) {
      extras.push({
        id: row._id,
        docKey: row.docKey,
        title: row.title.trim(),
        href: resolvedHref,
        group: row.group || 'E',
        category: row.category?.trim() || 'Compliance',
        desc: row.description?.trim() || undefined,
      });
    }
  }

  return [...merged.filter((d) => !hiddenIds.has(d.id)), ...extras];
}

export function getDocumentHref(
  docs: ComplianceDocItem[],
  docKey: string,
  fallbackHref: string,
): string {
  return docs.find((d) => d.docKey === docKey)?.href || fallbackHref;
}

export async function getGalleryData(): Promise<{
  groups: GalleryCategoryGroup[];
  homePreview: HomePreviewPhoto[];
  totalCount: number;
}> {
  type RawPhoto = {
    _id: string;
    photoKey?: string;
    title?: string;
    category?: 'campus' | 'academics' | 'sports' | 'events';
    image?: SanityImageSource;
    imageNote?: string;
    showOnHomepage?: boolean;
    isVisible?: boolean;
  };
  const [rows, catalogManaged] = await Promise.all([
    fetchSanity<RawPhoto[]>(galleryPhotosQuery),
    fetchSanity<boolean>(catalogManagedQuery),
  ]);

  const fallbackPhotos = DEFAULT_GALLERY_GROUPS.flatMap((g) => g.photos);

  if (catalogManaged && rows && rows.length > 0) {
    const groups: GalleryCategoryGroup[] = DEFAULT_GALLERY_GROUPS.map((g) => ({
      ...g,
      photos: [],
    }));
    const featuredFromSanity: HomePreviewPhoto[] = [];

    for (const row of rows) {
      if (row.isVisible === false || !row.category) continue;
      const fallbackMatch = row.photoKey
        ? fallbackPhotos.find((p) => p.id === row.photoKey)
        : undefined;
      const src = resolveImageUrl(row.image, 1600) || fallbackMatch?.src || '';
      const title = row.title?.trim() || fallbackMatch?.title || '';
      if (!src || !title) continue;

      const group = groups.find((g) => g.id === row.category);
      if (group) {
        group.photos.push({
          id: row.photoKey || row._id,
          photoKey: row.photoKey,
          title,
          category: row.category,
          src,
          imageNote: row.imageNote?.trim() || undefined,
          showOnHomepage: Boolean(row.showOnHomepage),
        });
      }

      if (row.showOnHomepage && featuredFromSanity.length < 4) {
        featuredFromSanity.push({
          src,
          title,
          cat: GALLERY_CATEGORY_LABELS[row.category] || 'Campus',
        });
      }
    }

    const homePreview: HomePreviewPhoto[] = [...featuredFromSanity];
    if (homePreview.length < 4) {
      for (const group of groups) {
        for (const p of group.photos) {
          if (homePreview.length >= 4) break;
          if (!homePreview.some((hp) => hp.src === p.src)) {
            homePreview.push({
              src: p.src,
              title: p.title,
              cat: GALLERY_CATEGORY_LABELS[p.category] || 'Campus',
            });
          }
        }
      }
    }

    const totalCount = groups.reduce((sum, g) => sum + g.photos.length, 0);
    return { groups, homePreview, totalCount };
  }

  const groups: GalleryCategoryGroup[] = DEFAULT_GALLERY_GROUPS.map((g) => ({
    ...g,
    photos: g.photos.map((p) => ({ ...p })),
  }));
  const hiddenIds = new Set<string>();
  const featuredFromSanity: HomePreviewPhoto[] = [];

  if (rows && rows.length > 0) {
    for (const row of rows) {
      if (!row.category) continue;
      const group = groups.find((g) => g.id === row.category);
      if (!group) continue;

      const matchIdx = group.photos.findIndex(
        (p) =>
          (row.photoKey && p.id === row.photoKey) ||
          (row.title && p.title.toLowerCase() === row.title.trim().toLowerCase()),
      );

      if (row.isVisible === false) {
        if (matchIdx !== -1) {
          hiddenIds.add(group.photos[matchIdx].id);
        }
        continue;
      }

      const existing = matchIdx !== -1 ? group.photos[matchIdx] : undefined;
      const src = resolveImageUrl(row.image, 1600) || existing?.src || '';
      const title = row.title?.trim() || existing?.title || '';
      if (!src || !title) continue;

      const item = {
        id: existing?.id || row._id,
        photoKey: row.photoKey,
        title,
        category: row.category,
        src,
        imageNote:
          row.imageNote?.trim() || (row.image ? undefined : existing?.imageNote),
        showOnHomepage: Boolean(row.showOnHomepage),
      };

      if (matchIdx !== -1) {
        group.photos[matchIdx] = item;
      } else {
        group.photos.unshift(item);
      }

      if (row.showOnHomepage && featuredFromSanity.length < 4) {
        featuredFromSanity.push({
          src,
          title,
          cat: GALLERY_CATEGORY_LABELS[row.category] || 'Campus',
        });
      }
    }
  }

  groups.forEach((group) => {
    if (hiddenIds.size > 0) {
      group.photos = group.photos.filter((p) => !hiddenIds.has(p.id));
    }
  });

  const homePreview: HomePreviewPhoto[] = [...featuredFromSanity];
  for (const fallbackPhoto of DEFAULT_HOME_GALLERY_PREVIEW) {
    if (homePreview.length >= 4) break;
    if (!homePreview.some((p) => p.title.toLowerCase() === fallbackPhoto.title.toLowerCase())) {
      homePreview.push(fallbackPhoto);
    }
  }

  const totalCount = groups.reduce((sum, g) => sum + g.photos.length, 0);
  return { groups, homePreview, totalCount };
}

export async function getTestimonials(): Promise<TestimonialItem[]> {
  type RawTestimonial = {
    name?: string;
    role?: string;
    quote?: string;
    initials?: string;
    avatarBg?: string;
  };
  const rows = await fetchSanity<RawTestimonial[]>(testimonialsQuery);
  if (!rows || rows.length === 0) return DEFAULT_TESTIMONIALS;

  const valid = rows
    .filter((r) => r.name?.trim() && r.quote?.trim())
    .map((r) => {
      const name = r.name!.trim();
      return {
        name,
        role: r.role?.trim() || 'Parent',
        quote: r.quote!.trim(),
        initials: r.initials?.trim() || deriveInitials(name),
        avatarBg: r.avatarBg?.trim() || '#2d524f',
      };
    });

  return valid.length > 0 ? valid : DEFAULT_TESTIMONIALS;
}

export async function getFacilities(): Promise<FacilityData[]> {
  type RawFacility = {
    _id: string;
    facilityKey?: string;
    title?: string;
    category?: string;
    image?: SanityImageSource;
    imageNote?: string;
    desc?: string;
    specs?: string[];
    isVisible?: boolean;
  };
  const [rows, catalogManaged] = await Promise.all([
    fetchSanity<RawFacility[]>(facilitiesQuery),
    fetchSanity<boolean>(catalogManagedQuery),
  ]);

  if (catalogManaged && rows && rows.length > 0) {
    return rows
      .filter((r) => r.isVisible !== false)
      .map((row): FacilityData | null => {
        const fallback = row.facilityKey
          ? DEFAULT_FACILITIES.find((f) => f.id === row.facilityKey)
          : undefined;
        const image = resolveImageUrl(row.image, 1400) || fallback?.image || '';
        const title = row.title?.trim() || fallback?.title || '';
        const desc = row.desc?.trim() || fallback?.desc || '';
        if (!title || !desc || !image) return null;
        return {
          id: row.facilityKey || row._id,
          title,
          category: row.category?.trim() || fallback?.category || 'Campus Space',
          image,
          imageNote: row.imageNote?.trim() || undefined,
          desc,
          specs:
            row.specs && row.specs.length > 0
              ? row.specs
              : fallback?.specs || [],
        };
      })
      .filter((item): item is FacilityData => item !== null);
  }

  const merged: FacilityData[] = DEFAULT_FACILITIES.map((f) => ({
    ...f,
    specs: [...f.specs],
  }));
  if (!rows || rows.length === 0) return merged;

  const hiddenIds = new Set<string>();
  const extras: FacilityData[] = [];

  for (const row of rows) {
    const idx = row.facilityKey
      ? merged.findIndex((f) => f.id === row.facilityKey)
      : -1;

    if (row.isVisible === false) {
      if (idx !== -1) hiddenIds.add(merged[idx].id);
      continue;
    }

    const imageUrl = resolveImageUrl(row.image, 1400);

    if (idx !== -1) {
      const existing = merged[idx];
      merged[idx] = {
        ...existing,
        title: row.title?.trim() || existing.title,
        category: row.category?.trim() || existing.category,
        image: imageUrl || existing.image,
        imageNote:
          imageUrl && !row.imageNote
            ? undefined
            : row.imageNote?.trim() ?? existing.imageNote,
        desc: row.desc?.trim() || existing.desc,
        specs: row.specs && row.specs.length > 0 ? row.specs : existing.specs,
      };
    } else if (row.title && row.desc && imageUrl) {
      extras.push({
        id: row._id,
        title: row.title.trim(),
        category: row.category?.trim() || 'Campus Space',
        image: imageUrl,
        imageNote: row.imageNote?.trim() || undefined,
        desc: row.desc.trim(),
        specs: row.specs && row.specs.length > 0 ? row.specs : [],
      });
    }
  }

  return [...merged.filter((f) => !hiddenIds.has(f.id)), ...extras];
}

export async function getAcademicStages(): Promise<AcademicStageData[]> {
  type RawStage = {
    tabLabel?: string;
    range?: string;
    classes?: string;
    homeTitle?: string;
    age?: string;
    focus?: string;
    desc?: string;
    subjects?: string[];
    accentGold?: boolean;
  };
  const rows = await fetchSanity<RawStage[]>(academicStagesQuery);
  if (!rows || rows.length === 0) return DEFAULT_ACADEMIC_STAGES;

  const valid = rows
    .filter((r) => r.tabLabel?.trim() && r.classes?.trim() && r.desc?.trim())
    .map((r) => ({
      tabLabel: r.tabLabel!.trim(),
      stage: r.range?.trim() || r.tabLabel!.trim(),
      range: r.range?.trim() || r.tabLabel!.trim(),
      classes: r.classes!.trim(),
      homeTitle: r.homeTitle?.trim() || r.classes!.trim(),
      age: r.age?.trim() || '',
      focus: r.focus?.trim() || '',
      desc: r.desc!.trim(),
      subjects: r.subjects?.filter(Boolean) || [],
      accentGold: Boolean(r.accentGold),
    }));

  return valid.length > 0 ? valid : DEFAULT_ACADEMIC_STAGES;
}

export async function getFaqs(): Promise<FaqData[]> {
  type RawFaq = { question?: string; answer?: string };
  const rows = await fetchSanity<RawFaq[]>(faqItemsQuery);
  if (!rows || rows.length === 0) return DEFAULT_FAQS;

  const valid = rows
    .filter((r) => r.question?.trim() && r.answer?.trim())
    .map((r) => ({ q: r.question!.trim(), a: r.answer!.trim() }));

  return valid.length > 0 ? valid : DEFAULT_FAQS;
}

export async function getDailySchedule(): Promise<DailyScheduleData[]> {
  type RawItem = {
    time?: string;
    title?: string;
    desc?: string;
    tag?: string;
  };
  const rows = await fetchSanity<RawItem[]>(dailyScheduleQuery);
  if (!rows || rows.length === 0) return DEFAULT_DAILY_SCHEDULE;

  const valid = rows
    .filter((r) => r.time?.trim() && r.title?.trim() && r.desc?.trim())
    .map((r) => ({
      time: r.time!.trim(),
      title: r.title!.trim(),
      desc: r.desc!.trim(),
      tag: r.tag?.trim() || '',
    }));

  return valid.length > 0 ? valid : DEFAULT_DAILY_SCHEDULE;
}

export async function getAdmissionChecklist(): Promise<AdmissionDocChecklistData[]> {
  type RawDoc = { title?: string; desc?: string };
  const rows = await fetchSanity<RawDoc[]>(admissionChecklistQuery);
  if (!rows || rows.length === 0) return DEFAULT_ADMISSION_DOC_CHECKLIST;

  const valid = rows
    .filter((r) => r.title?.trim() && r.desc?.trim())
    .map((r) => ({ title: r.title!.trim(), desc: r.desc!.trim() }));

  return valid.length > 0 ? valid : DEFAULT_ADMISSION_DOC_CHECKLIST;
}
