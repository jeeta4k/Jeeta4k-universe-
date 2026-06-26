'use client';

import { ReactNode } from 'react';
import { Sidebar } from './Sidebar';

interface MainLayoutProps {
  children: ReactNode;
  activeWorld?: string;
  showSidebar?: boolean;
}

export function MainLayout({ children, activeWorld, showSidebar = true }: MainLayoutProps) {
  return (
    <div className="min-h-screen forbidden-bg">
      {showSidebar && <Sidebar activeWorld={activeWorld as any} />}
      <main
        className={`transition-all duration-300 ${
          showSidebar ? 'ml-20 lg:ml-20' : ''
        }`}
        style={showSidebar ? { marginLeft: '80px' } : {}}
      >
        {children}
      </main>
    </div>
  );
}
