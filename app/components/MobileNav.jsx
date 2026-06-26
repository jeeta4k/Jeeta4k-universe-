import Link from 'next/link';

const items = [
  { href: '/', icon: '🏠', label: 'Home' },
  { href: '/music', icon: '🎵', label: 'Music' },
  { href: '/betting', icon: '🎲', label: 'Bets' },
  { href: '/forbidden-engine', icon: '🔮', label: 'Forbidden' },
  { href: '/profile', icon: '👤', label: 'Profile' },
];

export default function MobileNav() {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 flex items-center justify-between border-t border-white/10 bg-black/95 px-6 py-3 text-white backdrop-blur-xl md:hidden">
      {items.map((item) => (
        <Link key={item.href} href={item.href} className="flex flex-col items-center gap-1 text-sm text-zinc-300 hover:text-white">
          <span className="text-xl">{item.icon}</span>
          <span>{item.label}</span>
        </Link>
      ))}
    </nav>
  );
}
