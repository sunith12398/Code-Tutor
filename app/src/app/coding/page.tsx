
import { Suspense } from 'react';
import CodingPageContent from '@/components/coding-page-content';

export default function CodingPage() {
  return (
    <Suspense fallback={<div className="flex h-screen w-full items-center justify-center">Loading Editor...</div>}>
      <CodingPageContent />
    </Suspense>
  );
}
