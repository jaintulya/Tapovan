import { type SchemaTypeDefinition } from 'sanity';
import { siteSettings } from './siteSettings';
import { notice } from './notice';
import { complianceDocument } from './complianceDocument';
import { galleryPhoto } from './galleryPhoto';
import { testimonial } from './testimonial';
import { facility } from './facility';
import { academicStage } from './academicStage';
import { faqItem } from './faqItem';
import { dailyScheduleItem } from './dailyScheduleItem';
import { admissionDocumentItem } from './admissionDocumentItem';

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [
    siteSettings,
    notice,
    complianceDocument,
    galleryPhoto,
    testimonial,
    facility,
    academicStage,
    dailyScheduleItem,
    faqItem,
    admissionDocumentItem,
  ],
};
