export default function Section({ title, description, children }) {
  return (
    <section className="mb-8 rounded-[2rem] border border-white/10 bg-black/70 p-6 shadow-[0_20px_80px_rgba(0,0,0,0.25)]">
      <div className="mb-6 flex flex-col gap-2">
        <p className="text-sm uppercase tracking-[0.35em] text-purple-300">{title}</p>
        {description ? <p className="max-w-3xl text-sm text-zinc-400">{description}</p> : null}
      </div>
      {children}
    </section>
  );
}
