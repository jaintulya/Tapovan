import type { StructureResolver } from 'sanity/structure';
import { Settings } from 'lucide-react';

/**
 * Organizes Studio navigation with School Settings as a singleton document
 * followed by grouped school content collections.
 */
export const structure: StructureResolver = (S) =>
  S.list()
    .title('Tapovan School Content')
    .items([
      S.listItem()
        .title('School Settings & Info')
        .id('siteSettings')
        .icon(Settings)
        .child(
          S.document()
            .schemaType('siteSettings')
            .documentId('siteSettings')
            .title('School Settings & Info'),
        ),
      S.divider(),
      ...S.documentTypeListItems().filter(
        (listItem) => listItem.getId() !== 'siteSettings',
      ),
    ]);
