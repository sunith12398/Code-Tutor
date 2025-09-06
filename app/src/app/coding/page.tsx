
import { Suspense } from 'react';
import CodingPageContent from '@/components/coding-page-content';

// This is the main server component for the page.
// It correctly uses Suspense to wrap the client component that uses the useSearchParams hook.
// This architecture is required by the Next.js App Router and fixes the server-side rendering crash.
export default function CodingPage() {
    return (
        <Suspense fallback={<div className="flex h-screen w-full items-center justify-center bg-background text-foreground">Loading Page...</div>}>
            <CodingPageContent />
        </Suspense>
    );
}
