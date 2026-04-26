'use client';

import HeroSection from '@/components/HeroSection';
import ProblemStatementSection from '@/components/ProblemStatementSection';
import SolutionStatementSection from '@/components/SolutionStatementSection';
import ProblemSection from '@/components/ProblemSection';
import SolutionsSection from '@/components/SolutionsSection';
import ScopeSection from '@/components/ScopeSection';
import UniquenessSection from '@/components/UniquenessSection';
import ProductionReadySection from '@/components/ProductionReadySection';
import TimelineSection from '@/components/TimelineSection';
import DocDrivenSection from '@/components/DocDrivenSection';
import InfrastructureSection from '@/components/InfrastructureSection';
import TechStackSection from '@/components/TechStackSection';
import TestingSection from '@/components/TestingSection';
import AttachmentsSection from '@/components/AttachmentsSection';
import DemoSection from '@/components/DemoSection';
import type { SlideEntry } from '@/lib/presentation/types';

export type ProposalVideoUrls = {
  videoMp4Url: string;
  videoWebmUrl: string;
};

export function ProposalFooter() {
  return (
    <footer className="py-12 px-6 md:px-12 lg:px-24 border-t border-border bg-surface text-center">
      <div className="font-mono text-xs text-ink-muted uppercase tracking-widest">
        &copy; {new Date().getFullYear()} LumenDev. All rights reserved.
      </div>
    </footer>
  );
}

export function ProposalSections({ videoMp4Url, videoWebmUrl }: ProposalVideoUrls) {
  return (
    <>
      <HeroSection />
      {/* <ProblemStatementSection />
      <SolutionStatementSection /> */}
      <ProblemSection />
      <SolutionsSection />
      <ScopeSection />
      <UniquenessSection />
      <ProductionReadySection />
      <TimelineSection />
      <DocDrivenSection />
      <TechStackSection />
      <TestingSection />
      <AttachmentsSection />
      <DemoSection videoMp4Url={videoMp4Url} videoWebmUrl={videoWebmUrl} />
      <ProposalFooter />
    </>
  );
}

// export const PROPOSAL_SLIDE_ENTRIES: SlideEntry<ProposalVideoUrls>[] = [
//   { id: 'hero', title: 'Hero', render: () => <HeroSection /> },
//   { id: 'problem', title: 'Problem', render: () => <ProblemSection /> },
//   { id: 'solutions', title: 'Solutions', render: () => <SolutionsSection /> },
//   { id: 'scope', title: 'Scope', render: () => <ScopeSection /> },
//   { id: 'uniqueness', title: 'Uniqueness', render: () => <UniquenessSection /> },
//   { id: 'production', title: 'Production ready', render: () => <ProductionReadySection /> },
//   { id: 'timeline', title: 'Timeline', render: () => <TimelineSection variant="presentation" /> },
//   { id: 'testing', title: 'Testing', render: () => <TestingSection /> },
//   { id: 'attachments', title: 'Attachments', render: () => <AttachmentsSection /> },
//   {
//     id: 'demo',
//     title: 'Demo',s
//     render: ({ videoMp4Url, videoWebmUrl }) => (
//       <DemoSection videoMp4Url={videoMp4Url} videoWebmUrl={videoWebmUrl} />
//     ),
//   },
//   { id: 'footer', title: 'Closing', render: () => <ProposalFooter /> },
// ];

export const PROPOSAL_SLIDE_ENTRIES: SlideEntry<ProposalVideoUrls>[] = [
  { id: 'hero', title: 'Hero', render: () => <HeroSection /> },
  { id: 'problem-statement', title: 'The problem', render: () => <ProblemStatementSection /> },
  { id: 'solution-statement', title: 'Our solution', render: () => <SolutionStatementSection /> },
  // { id: 'problem', title: 'Problem', render: () => <ProblemSection /> },
  // { id: 'solutions', title: 'Solutions', render: () => <SolutionsSection /> },
  // { id: 'scope', title: 'Scope', render: () => <ScopeSection /> },
  // { id: 'uniqueness', title: 'Uniqueness', render: () => <UniquenessSection /> },
  // { id: 'production', title: 'Production ready', render: () => <ProductionReadySection /> },
  { id: 'infrastructure', title: 'Infrastructure', render: () => <InfrastructureSection /> },
  { id: 'docs', title: 'Doc-driven', render: () => <DocDrivenSection /> },
  // { id: 'tech', title: 'Tech stack', render: () => <TechStackSection /> },
  { id: 'timeline', title: 'Timeline', render: () => <TimelineSection variant="presentation" /> },
  { id: 'footer', title: 'Closing', render: () => <ProposalFooter /> },
];
