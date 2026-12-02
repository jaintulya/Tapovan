'use client';

/**
 * Embedded Sanity Studio configuration mounted at /studio.
 */

import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';

import { apiVersion, dataset, projectId } from './src/sanity/env';
import { schema } from './src/sanity/schemaTypes';
import { structure } from './src/sanity/structure';
import { backupTool } from './src/sanity/plugins/backupTool';

export default defineConfig({
  basePath: '/studio',
  title: 'Tapovan Vatsalyadham School CMS',
  projectId,
  dataset,
  schema,
  plugins: [
    structureTool({ structure }),
    visionTool({ defaultApiVersion: apiVersion }),
    backupTool(),
  ],
});
