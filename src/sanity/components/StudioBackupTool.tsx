'use client';

import React, { useCallback, useEffect, useState } from 'react';
import { useClient } from 'sanity';
import {
  Archive,
  CheckCircle2,
  Download,
  FileText,
  Image as ImageIcon,
  RefreshCw,
  AlertTriangle,
} from 'lucide-react';
import { apiVersion } from '../env';
import { createZipBlob, type ZipEntryInput } from '../lib/zip';

interface AssetRecord {
  _id: string;
  _type: 'sanity.imageAsset' | 'sanity.fileAsset';
  originalFilename?: string;
  extension?: string;
  size?: number;
  url: string;
}

interface BackupStats {
  documents: number;
  images: number;
  files: number;
  totalBytes: number;
}

const DOCS_QUERY = `*[!(_id in path("_.**")) && !(_type in ["sanity.imageAsset", "sanity.fileAsset"])] | order(_type asc, _createdAt asc)`;
const ASSETS_QUERY = `*[_type in ["sanity.imageAsset", "sanity.fileAsset"] && defined(url)] | order(_type asc, originalFilename asc){
  _id,
  _type,
  originalFilename,
  extension,
  size,
  url
}`;

function formatBytes(bytes: number): string {
  if (!bytes || bytes <= 0) return '0 MB';
  if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} MB`;
}

function makeUniqueFilename(
  asset: AssetRecord,
  usedNames: Set<string>,
): string {
  const folder = asset._type === 'sanity.imageAsset' ? 'images' : 'files';
  const fallbackExt = asset._type === 'sanity.imageAsset' ? 'jpg' : 'pdf';
  const rawBase = (asset.originalFilename || asset._id)
    .replace(/[<>:"/\\|?*]/g, '_')
    .trim();
  const hasExt = /\.[a-z0-9]{2,6}$/i.test(rawBase);
  const fullName = hasExt ? rawBase : `${rawBase}.${asset.extension || fallbackExt}`;

  let candidate = `${folder}/${fullName}`;
  if (!usedNames.has(candidate.toLowerCase())) {
    usedNames.add(candidate.toLowerCase());
    return candidate;
  }

  const dotIdx = fullName.lastIndexOf('.');
  const stem = dotIdx !== -1 ? fullName.slice(0, dotIdx) : fullName;
  const ext = dotIdx !== -1 ? fullName.slice(dotIdx) : '';
  let counter = 2;
  while (usedNames.has(`${folder}/${stem}-${counter}${ext}`.toLowerCase())) {
    counter += 1;
  }
  candidate = `${folder}/${stem}-${counter}${ext}`;
  usedNames.add(candidate.toLowerCase());
  return candidate;
}

function rewriteAssetsForNdjson(
  node: unknown,
  assetPathById: Map<string, { relPath: string; kind: 'image' | 'file' }>,
): unknown {
  if (Array.isArray(node)) {
    return node.map((item) => rewriteAssetsForNdjson(item, assetPathById));
  }
  if (!node || typeof node !== 'object') {
    return node;
  }

  const record = node as Record<string, unknown>;
  const assetObj = record.asset as Record<string, unknown> | undefined;
  const ref = typeof assetObj?._ref === 'string' ? assetObj._ref : null;
  if (ref && assetPathById.has(ref)) {
    const info = assetPathById.get(ref)!;
    return { _sanityAsset: `${info.kind}@file://./${info.relPath}` };
  }

  const out: Record<string, unknown> = {};
  for (const [k, v] of Object.entries(record)) {
    if (k === '_rev' || k === '_createdAt' || k === '_updatedAt') continue;
    out[k] = rewriteAssetsForNdjson(v, assetPathById);
  }
  return out;
}

export default function StudioBackupTool() {
  const client = useClient({ apiVersion });
  const [stats, setStats] = useState<BackupStats | null>(null);
  const [loadingStats, setLoadingStats] = useState(true);
  const [isDownloading, setIsDownloading] = useState(false);
  const [progressText, setProgressText] = useState('');
  const [statusMessage, setStatusMessage] = useState<{
    type: 'success' | 'warning' | 'error';
    text: string;
  } | null>(null);

  const loadStats = useCallback(async () => {
    setLoadingStats(true);
    try {
      const [docs, assets] = await Promise.all([
        client.fetch<number>(`count(*[!(_id in path("_.**")) && !(_type in ["sanity.imageAsset", "sanity.fileAsset"])])`),
        client.fetch<AssetRecord[]>(ASSETS_QUERY),
      ]);
      const images = assets.filter((a) => a._type === 'sanity.imageAsset').length;
      const files = assets.filter((a) => a._type === 'sanity.fileAsset').length;
      const totalBytes = assets.reduce((sum, a) => sum + (a.size || 0), 0);
      setStats({ documents: docs, images, files, totalBytes });
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Unable to fetch Studio statistics.',
      });
    } finally {
      setLoadingStats(false);
    }
  }, [client]);

  useEffect(() => {
    loadStats();
  }, [loadStats]);

  const handleDownloadBackup = async () => {
    setIsDownloading(true);
    setStatusMessage(null);
    setProgressText('Fetching all live documents and media list...');

    try {
      const [docs, assets] = await Promise.all([
        client.fetch<Record<string, unknown>[]>(DOCS_QUERY),
        client.fetch<AssetRecord[]>(ASSETS_QUERY),
      ]);

      const encoder = new TextEncoder();
      const zipEntries: ZipEntryInput[] = [];
      const usedNames = new Set<string>();
      const assetPathById = new Map<string, { relPath: string; kind: 'image' | 'file' }>();
      const failedAssets: string[] = [];

      for (let i = 0; i < assets.length; i++) {
        const asset = assets[i];
        const relPath = makeUniqueFilename(asset, usedNames);
        const kind = asset._type === 'sanity.imageAsset' ? 'image' : 'file';
        setProgressText(
          `Downloading media ${i + 1} of ${assets.length}: ${relPath.split('/').pop()}`,
        );

        try {
          const response = await fetch(asset.url);
          if (!response.ok) {
            failedAssets.push(`${relPath} (HTTP ${response.status})`);
            continue;
          }
          const buffer = await response.arrayBuffer();
          zipEntries.push({ name: relPath, data: new Uint8Array(buffer) });
          assetPathById.set(asset._id, { relPath, kind });
        } catch {
          failedAssets.push(relPath);
        }
      }

      setProgressText('Packaging documents and creating .zip archive...');

      const exportDocsForNdjson = docs.map((d) => rewriteAssetsForNdjson(d, assetPathById));
      const ndjsonText =
        exportDocsForNdjson.map((d) => JSON.stringify(d)).join('\n') +
        (exportDocsForNdjson.length ? '\n' : '');

      const readableJson = JSON.stringify(
        {
          exportedAt: new Date().toISOString(),
          documentCount: docs.length,
          downloadedMediaCount: assetPathById.size,
          failedAssets,
          documents: docs,
        },
        null,
        2,
      );

      const readmeText = [
        'TAPOVAN VATSALYADHAM SCHOOL — SANITY CMS LIVE BACKUP',
        `Generated: ${new Date().toLocaleString()}`,
        '',
        'WHAT IS INSIDE THIS ZIP:',
        `- images/          All live website images downloaded from Sanity (${Array.from(assetPathById.values()).filter((x) => x.kind === 'image').length} files)`,
        `- files/           All live PDFs downloaded from Sanity (${Array.from(assetPathById.values()).filter((x) => x.kind === 'file').length} files)`,
        `- content/all-documents.json   Readable JSON copy of all ${docs.length} documents`,
        '- data.ndjson      Sanity import file so a developer can restore everything with:',
        '                   npx sanity dataset import <unzipped-folder> production --replace',
        ...(failedAssets.length > 0
          ? ['', 'FAILED MEDIA DOWNLOADS (if any):', ...failedAssets.map((f) => `- ${f}`)]
          : []),
      ].join('\n');

      zipEntries.push(
        { name: 'data.ndjson', data: encoder.encode(ndjsonText) },
        { name: 'content/all-documents.json', data: encoder.encode(readableJson) },
        { name: 'README.txt', data: encoder.encode(readmeText) },
      );

      const zipBlob = createZipBlob(zipEntries);
      const dateStamp = new Date().toISOString().slice(0, 10);
      const downloadUrl = URL.createObjectURL(zipBlob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `tapovan-website-backup-${dateStamp}.zip`;
      document.body.appendChild(link);
      link.click();
      link.remove();
      setTimeout(() => URL.revokeObjectURL(downloadUrl), 4000);

      if (failedAssets.length > 0) {
        setStatusMessage({
          type: 'warning',
          text: `Backup downloaded with ${docs.length} documents and ${assetPathById.size} media files (${failedAssets.length} media files skipped — see README.txt inside ZIP).`,
        });
      } else {
        setStatusMessage({
          type: 'success',
          text: `Full backup downloaded: ${docs.length} documents and ${assetPathById.size} media files saved in tapovan-website-backup-${dateStamp}.zip.`,
        });
      }
    } catch (err) {
      setStatusMessage({
        type: 'error',
        text: err instanceof Error ? err.message : 'Failed to build backup archive.',
      });
    } finally {
      setIsDownloading(false);
      setProgressText('');
    }
  };

  return (
    <div
      style={{
        minHeight: 'calc(100vh - 56px)',
        padding: '32px 20px',
        backgroundColor: 'var(--card-bg-color, #13141a)',
        color: 'var(--card-fg-color, #ffffff)',
        fontFamily: 'system-ui, -apple-system, sans-serif',
      }}
    >
      <div style={{ maxWidth: '720px', margin: '0 auto' }}>
        <div
          style={{
            border: '1px solid var(--card-border-color, #2a2c38)',
            borderRadius: '12px',
            padding: '28px',
            backgroundColor: 'rgba(255,255,255,0.02)',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '12px' }}>
            <Archive style={{ width: '26px', height: '26px', color: '#dfc488' }} />
            <h1 style={{ margin: 0, fontSize: '22px', fontWeight: 700 }}>
              Website Data &amp; Media Backup (.zip)
            </h1>
          </div>

          <p style={{ margin: '0 0 22px', fontSize: '14px', lineHeight: 1.6, opacity: 0.85 }}>
            Download a single <code>.zip</code> archive containing all published and draft documents,
            photos, and PDF files currently stored in Sanity Studio — no developer tools or VS Code
            required.
          </p>

          {/* Live Counts Strip */}
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))',
              gap: '12px',
              marginBottom: '24px',
            }}
          >
            <div
              style={{
                border: '1px solid var(--card-border-color, #2a2c38)',
                borderRadius: '8px',
                padding: '14px',
              }}
            >
              <div style={{ fontSize: '12px', opacity: 0.7, marginBottom: '4px' }}>
                Studio Documents
              </div>
              <div style={{ fontSize: '22px', fontWeight: 700 }}>
                {loadingStats ? '…' : stats?.documents ?? 0}
              </div>
            </div>

            <div
              style={{
                border: '1px solid var(--card-border-color, #2a2c38)',
                borderRadius: '8px',
                padding: '14px',
              }}
            >
              <div
                style={{
                  fontSize: '12px',
                  opacity: 0.7,
                  marginBottom: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <ImageIcon style={{ width: '14px', height: '14px' }} /> Photos
              </div>
              <div style={{ fontSize: '22px', fontWeight: 700 }}>
                {loadingStats ? '…' : stats?.images ?? 0}
              </div>
            </div>

            <div
              style={{
                border: '1px solid var(--card-border-color, #2a2c38)',
                borderRadius: '8px',
                padding: '14px',
              }}
            >
              <div
                style={{
                  fontSize: '12px',
                  opacity: 0.7,
                  marginBottom: '4px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '6px',
                }}
              >
                <FileText style={{ width: '14px', height: '14px' }} /> PDFs / Files
              </div>
              <div style={{ fontSize: '22px', fontWeight: 700 }}>
                {loadingStats ? '…' : stats?.files ?? 0}
              </div>
            </div>

            <div
              style={{
                border: '1px solid var(--card-border-color, #2a2c38)',
                borderRadius: '8px',
                padding: '14px',
              }}
            >
              <div style={{ fontSize: '12px', opacity: 0.7, marginBottom: '4px' }}>
                Total Media Size
              </div>
              <div style={{ fontSize: '22px', fontWeight: 700 }}>
                {loadingStats ? '…' : formatBytes(stats?.totalBytes ?? 0)}
              </div>
            </div>
          </div>

          {!loadingStats && stats && stats.documents === 0 && (
            <div
              style={{
                padding: '12px 14px',
                borderRadius: '8px',
                border: '1px solid rgba(223, 196, 136, 0.35)',
                backgroundColor: 'rgba(223, 196, 136, 0.08)',
                fontSize: '13px',
                lineHeight: 1.5,
                marginBottom: '20px',
              }}
            >
              Studio currently has <strong>0 saved documents</strong> (your website is displaying
              the built-in codebase defaults). Run <code>npm run sanity:seed</code> once or publish
              documents in Structure first so backups include your full site catalog.
            </div>
          )}

          {/* Action Buttons */}
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: '12px', alignItems: 'center' }}>
            <button
              type="button"
              disabled={isDownloading}
              onClick={handleDownloadBackup}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '8px',
                backgroundColor: '#c29b38',
                color: '#13141a',
                fontWeight: 700,
                fontSize: '14px',
                padding: '12px 20px',
                borderRadius: '8px',
                border: 'none',
                cursor: isDownloading ? 'not-allowed' : 'pointer',
                opacity: isDownloading ? 0.7 : 1,
              }}
            >
              <Download style={{ width: '16px', height: '16px' }} />
              <span>{isDownloading ? 'Creating Backup ZIP…' : 'Download Full Backup (.zip)'}</span>
            </button>

            <button
              type="button"
              disabled={loadingStats || isDownloading}
              onClick={loadStats}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '6px',
                backgroundColor: 'transparent',
                color: 'inherit',
                fontWeight: 600,
                fontSize: '13px',
                padding: '11px 16px',
                borderRadius: '8px',
                border: '1px solid var(--card-border-color, #2a2c38)',
                cursor: loadingStats || isDownloading ? 'not-allowed' : 'pointer',
              }}
            >
              <RefreshCw style={{ width: '14px', height: '14px' }} />
              <span>Refresh Counts</span>
            </button>
          </div>

          {progressText && (
            <p style={{ margin: '16px 0 0', fontSize: '13px', opacity: 0.85 }}>{progressText}</p>
          )}

          {statusMessage && (
            <div
              style={{
                marginTop: '18px',
                padding: '12px 14px',
                borderRadius: '8px',
                border:
                  statusMessage.type === 'success'
                    ? '1px solid rgba(34, 197, 94, 0.4)'
                    : statusMessage.type === 'warning'
                      ? '1px solid rgba(234, 179, 8, 0.45)'
                      : '1px solid rgba(239, 68, 68, 0.45)',
                backgroundColor:
                  statusMessage.type === 'success'
                    ? 'rgba(34, 197, 94, 0.1)'
                    : statusMessage.type === 'warning'
                      ? 'rgba(234, 179, 8, 0.1)'
                      : 'rgba(239, 68, 68, 0.1)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '10px',
                fontSize: '13px',
                lineHeight: 1.5,
              }}
            >
              {statusMessage.type === 'success' ? (
                <CheckCircle2 style={{ width: '18px', height: '18px', flexShrink: 0 }} />
              ) : (
                <AlertTriangle style={{ width: '18px', height: '18px', flexShrink: 0 }} />
              )}
              <span>{statusMessage.text}</span>
            </div>
          )}

          <div
            style={{
              marginTop: '24px',
              paddingTop: '18px',
              borderTop: '1px solid var(--card-border-color, #2a2c38)',
              fontSize: '13px',
              lineHeight: 1.65,
              opacity: 0.8,
            }}
          >
            <strong>Inside your downloaded .zip:</strong>
            <ul style={{ margin: '6px 0 0', paddingLeft: '18px' }}>
              <li>
                <code>images/</code> &amp; <code>files/</code> — every uploaded school photo &amp; PDF
                ready to open on any computer
              </li>
              <li>
                <code>content/all-documents.json</code> — readable text backup of all school settings
                &amp; content
              </li>
              <li>
                <code>data.ndjson</code> — full restore bundle (a developer can restore it into any
                Sanity project anytime)
              </li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
