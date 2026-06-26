export default function Card({ title, subtitle, children, accent }) {
  return (
    <div className={`neon-card rounded-[2rem] border border-white/10 p-6 ${accent || ''}`}>
      <div className="mb-4">
        <p className="text-sm uppercase tracking-[0.35em] text-zinc-500">{subtitle}</p>
        <h2 className="mt-2 text-2xl font-extrabold text-white">{title}</h2>
      </div>
      {children}
    </div>
  );
}
