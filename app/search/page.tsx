import React, { Suspense } from 'react';
import SearchResultsClient from './SearchResultsClient';

export default function SearchResultsPage() {
  return (
    <Suspense fallback={<div className="min-h-screen flex items-center justify-center text-white">Loading search...</div>}>
      <SearchResultsClient />
    </Suspense>
  );
}
