import PresentationClient from './PresentationClient';
import {
  PROPOSAL_SLIDE_ENTRIES,
  type ProposalVideoUrls,
} from '@/components/ProposalSections';

export default function PresentationPage() {
  const rawMp4 = process.env.NEXT_PUBLIC_DEMO_VIDEO_MP4_URL ?? '';
  const videoMp4Url = rawMp4 ? '/api/demo-video' : '';
  const videoWebmUrl = process.env.NEXT_PUBLIC_DEMO_VIDEO_WEBM_URL ?? '';

  const context: ProposalVideoUrls = { videoMp4Url, videoWebmUrl };

  return (
    <PresentationClient
      slides={PROPOSAL_SLIDE_ENTRIES}
      context={context}
      config={{
        pdfFileName: 'aksara-karir-proposal',
        homeLabel: 'Proposal',
        homeHref: '/',
      }}
    />
  );
}
