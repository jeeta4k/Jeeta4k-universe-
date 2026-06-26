import Link from 'next/link';

const navItems = [
  { label: 'Home', href: '/' },
  { label: 'Live Feed', href: '/live-feed' },
  { label: 'Content', href: '/content' },
  { label: 'Music', href: '/music' },
  { label: 'AI Tools', href: '/ai-tools' },
  { label: 'Marketplace', href: '/marketplace' },
  { label: 'Forbidden', href: '/forbidden-engine' },
];

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-white/10 bg-black/90 backdrop-blur-xl px-6 py-4">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="h-12 w-12 rounded-3xl bg-gradient-to-br from-[#c41e3a] via-[#7c2ae8] to-[#35165b] shadow-[0_0_30px_rgba(196,30,58,0.35)] flex items-center justify-center text-lg font-black">
            J4
          </div>
          <div>
            <p className="text-xs uppercase tracking-[0.35em] text-zinc-500">JEETA4K Universe</p>
            <h1 className="text-xl font-semibold text-white">Forbidden Engine Horizon</h1>
          </div>
        </div>

        <nav className="hidden items-center gap-4 md:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm text-zinc-300 transition hover:text-white">
              {item.label}
            </Link>
          ))}
        </nav>

        <button className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-white transition hover:bg-white/10">
          Sign in
        </button>
      </div>
    </header>
  );
}
