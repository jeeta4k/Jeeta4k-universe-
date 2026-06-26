export default function Sidebar() {
  return (
    <aside className="fixed left-0 top-0 h-full w-20 bg-[#0a0015] border-r border-[#b11226]/30 flex flex-col items-center py-6 space-y-6">
      <div className="text-[#b11226] font-bold text-xl">F</div>
      <nav className="flex flex-col space-y-4 text-gray-400 text-sm">
        <a href="#" className="hover:text-[#b11226]">Home</a>
        <a href="#" className="hover:text-[#b11226]">Reels</a>
        <a href="#" className="hover:text-[#b11226]">Messages</a>
        <a href="#" className="hover:text-[#b11226]">Search</a>
        <a href="#" className="hover:text-[#b11226]">Profile</a>
      </nav>
    </aside>
  );
}
