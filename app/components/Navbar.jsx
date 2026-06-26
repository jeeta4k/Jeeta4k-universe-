export default function Navbar() {
  const links = ["Home", "Premium", "Betting", "Contact"];
  return (
    <nav className="flex justify-center gap-6 py-4 border-b border-gray-800 text-sm text-gray-300">
      {links.map((link) => (
        <a
          key={link}
          href="#"
          className="hover:text-yellow-400 transition"
        >
          {link}
        </a>
      ))}
    </nav>
  );
}
d