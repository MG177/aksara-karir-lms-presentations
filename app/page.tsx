import { ProposalSections } from '@/components/ProposalSections';

export default function Home() {
  const rawMp4 = process.env.NEXT_PUBLIC_DEMO_VIDEO_MP4_URL ?? '';
  const videoMp4Url = rawMp4 ? '/api/demo-video' : '';
  const videoWebmUrl = process.env.NEXT_PUBLIC_DEMO_VIDEO_WEBM_URL ?? '';
  return (
    <main className="min-h-screen">
      <ProposalSections videoMp4Url={videoMp4Url} videoWebmUrl={videoWebmUrl} />
    </main>
  );
}
