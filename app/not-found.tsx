'use client';

import { useRouter } from 'next/navigation';
import { MainLayout } from '@/components/MainLayout';

export default function NotFound() {
  const router = useRouter();

  return (
    <MainLayout showSidebar={false}>
      <div className="min-h-screen forbidden-bg flex items-center justify-center px-6">
        <div className="text-center space-y-8 max-w-2xl">
          <div>
            <h1 className="text-9xl lg:text-[150px] font-black text-transparent bg-clip-text bg-gradient-to-r from-forbidden-crimson to-forbidden-glow mb-4">
              404
            </h1>
            <h2 className="text-4xl lg:text-5xl font-black text-forbidden-crimson mb-4">
              Access Forbidden
            </h2>
            <p className="text-xl text-gray-400 mb-8">
              The forbidden knowledge you seek does not exist on this plane.
            </p>
          </div>

          <div className="p-8 rounded-lg border-2 border-forbidden-crimson/30 bg-gradient-to-br from-forbidden-crimson/10 to-forbidden-purple/10">
            <p className="text-gray-300 mb-6">
              This page has been removed, hidden, or never existed. The Forbidden Engine's knowledge base has no record of this location.
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <button
                onClick={() => router.push('/')}
                className="btn-forbidden px-8 py-4 font-bold text-lg"
              >
                Return to Forbidden Engine
              </button>
              <button
                onClick={() => router.back()}
                className="btn-forbidden-outline px-8 py-4 font-bold text-lg"
              >
                Go Back
              </button>
            </div>
          </div>

          {/* Decorative Elements */}
          <div className="pt-8 space-y-4 text-gray-500 text-sm">
            <p>🔮 The Forbidden Seal watches over lost souls</p>
            <p>📡 Signal not found • Transmission failed</p>
            <p>🔐 Access Restricted • Knowledge Hidden</p>
          </div>
        </div>
      </div>
    </MainLayout>
  );
}
