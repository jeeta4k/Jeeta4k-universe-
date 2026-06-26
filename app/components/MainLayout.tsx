import Sidebar from './Sidebar';
import MobileNav from './MobileNav';

export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative min-h-screen">
      <Sidebar />
      <div className="min-h-screen pl-24 md:pl-24 lg:pl-24 xl:pl-24">
        {children}
      </div>
      <MobileNav />
    </div>
  );
}
