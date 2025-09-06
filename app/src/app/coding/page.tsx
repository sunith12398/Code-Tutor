
'use client';

import { Suspense } from 'react';
import dynamic from 'next/dynamic';

const CodingPageContent = dynamic(() => import('@/components/coding-page-content'), { 
  ssr: false,
  loading: () => <div className="flex h-screen w-full items-center justify-center bg-background text-foreground">Loading Editor...</div>
});

export default function CodingPage() {
    return (
        <Suspense fallback={<div className="flex h-screen w-full items-center justify-center bg-background text-foreground">Loading Page...</div>}>
            <CodingPageContent />
        </Suspense>
    );
}
