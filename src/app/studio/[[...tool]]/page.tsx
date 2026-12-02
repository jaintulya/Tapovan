import { NextStudio } from 'next-sanity/studio';
import config from '../../../../sanity.config';
import { projectId } from '@/sanity/env';

export const dynamic = 'force-static';

export { metadata, viewport } from 'next-sanity/studio';

export default function StudioPage() {
  if (!projectId) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#faf9f5] px-6 py-12 text-center">
        <div className="max-w-lg rounded-2xl border border-[#e5e1d8] bg-white p-8 shadow-sm space-y-3">
          <h1 className="text-xl font-serif font-bold text-[#1e3835]">
            Sanity Studio Setup Pending
          </h1>
          <p className="text-sm text-black/80 leading-relaxed">
            Set <code className="px-1.5 py-0.5 rounded bg-[#f4f1ea] font-mono text-xs">NEXT_PUBLIC_SANITY_PROJECT_ID</code> in <code className="px-1.5 py-0.5 rounded bg-[#f4f1ea] font-mono text-xs">.env.local</code> and restart the server to open Sanity Studio at <code className="px-1.5 py-0.5 rounded bg-[#f4f1ea] font-mono text-xs">/studio</code>.
          </p>
        </div>
      </div>
    );
  }

  return <NextStudio config={config} />;
}
