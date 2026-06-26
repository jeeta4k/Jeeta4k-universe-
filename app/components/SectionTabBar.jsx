import Link from 'next/link'

const tabs = [
  { label: 'News', href: '/' },
  { label: 'Search', href: '/' },
  { label: 'Feed', href: '/' },
  { label: 'Mentors', href: '/' },
  { label: 'Premium', href: '/' },
]

export default function Section2NavBar() {
  return (
    <nav className="flex justify-center items-center gap-6 py-6 border-b border-[#7A00FF]">
      {tabs.map((tab) => (
        <Link
          key={tab.label}
          href={tab.href}
          className="text-[#FF003C] font-semibold text-lg hover:text-[#7A00FF] transition-all duration-300 drop-shadow-[0_0_8px_rgba(255,0,60,0.6)]"
        >
          {tab.label}
        </Link>
      ))}
    </nav>
  )
}
