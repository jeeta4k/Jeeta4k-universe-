import Link from 'next/link';

const navItems = [
  { label: 'Home', href: '/', icon: '🏠' },
  { label: 'Reels', href: '/#reels', icon: '🎞️' },
  { label: 'Search', href: '/search', icon: '🔍' },
  { label: 'Notifications', href: '/notifications', icon: '🔔' },
  { label: 'Create', href: '/upload', icon: '➕' },
  { label: 'Dashboard', href: '/creator-hub', icon: '📊' },
  { label: 'Profile', href: '/profile', icon: '👤' },
];

export default function SidebarPanel() {
  return (
    <aside className="hidden h-screen w-24 flex-col gap-4 border-r border-zinc-900 bg-zinc-950/95 p-4 text-white xl:flex">
      <div className="flex h-16 w-16 items-center justify-center rounded-3xl bg-gradient-to-br from-amber-400 via-orange-400 to-rose-500 text-2xl shadow-2xl shadow-amber-500/20">
        <span className="font-black">J</span>
      </div>

      <nav className="space-y-3">
        {navItems.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="group relative flex h-14 w-14 items-center justify-center rounded-3xl border border-zinc-800 bg-zinc-900/85 text-white shadow-lg shadow-purple-500/10 transition hover:border-purple-500/30 hover:bg-purple-500/10"
            aria-label={item.label}
          >
            <div className="absolute inset-0 rounded-3xl bg-gradient-to-br from-violet-500 via-fuchsia-500 to-amber-400 opacity-0 transition duration-200 group-hover:opacity-20" />
            <span className="relative text-xl">{item.icon}</span>
            <span className="sidebar-tab-label absolute left-full top-1/2 hidden -translate-y-1/2 rounded-full border border-zinc-800 bg-zinc-950/95 px-3 py-2 text-xs uppercase tracking-[0.35em] text-zinc-100 shadow-xl shadow-black/40 group-hover:block">
              {item.label}
            </span>
          </Link>
        ))}
      </nav>

      <div className="mt-auto rounded-3xl border border-purple-500/20 bg-purple-500/5 p-4 text-xs leading-5 text-zinc-300">
        <p className="text-[10px] uppercase tracking-[0.45em] text-purple-300">Premium</p>
        <h2 className="mt-3 text-base font-semibold text-white">Forbidden Search</h2>
        <p className="mt-2 text-xs leading-5 text-zinc-400">
          Hidden discovery tools for advanced creators.
        </p>
        <Link
          href="/forbidden"
          className="mt-4 inline-flex rounded-full bg-purple-600 px-3 py-2 text-xs font-semibold text-white transition hover:bg-purple-500"
        >
          Open
        </Link>
      </div>

      <div className="mt-4 rounded-3xl border border-zinc-800 bg-black/40 p-4 text-xs text-zinc-400">
        <p className="font-semibold text-white">More</p>
        <ul className="mt-3 space-y-2">
          <li><Link href="/settings" className="hover:text-purple-300">Settings</Link></li>
          <li><Link href="/help" className="hover:text-purple-300">Help</Link></li>
          <li><Link href="/feedback" className="hover:text-purple-300">Feedback</Link></li>
        </ul>
      </div>
    </aside>
  );
}
