import { definePlugin } from 'sanity';
import { Archive } from 'lucide-react';
import StudioBackupTool from '../components/StudioBackupTool';

/**
 * Adds a one-click "Backup" tab to Sanity Studio so non-technical admins
 * can download all live documents, images, and PDFs as a .zip archive.
 */
export const backupTool = definePlugin({
  name: 'tapovan-backup-tool',
  tools: [
    {
      name: 'backup',
      title: 'Backup',
      icon: Archive,
      component: StudioBackupTool,
    },
  ],
});
