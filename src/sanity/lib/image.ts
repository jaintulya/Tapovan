import createImageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

import { dataset, projectId } from '../env';

const builder = projectId
  ? createImageUrlBuilder({ projectId, dataset })
  : null;

export const urlFor = (source: SanityImageSource) => {
  if (!builder) {
    throw new Error('Sanity projectId is not configured');
  }
  return builder.image(source);
};
