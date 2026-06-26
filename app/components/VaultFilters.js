"use client";

export default function VaultFilters({ filters, setFilters }) {
  return (
    <div className="max-w-4xl mx-auto mt-16 mb-10 p-6 rounded-xl bg-black/40 border border-purple-700/40 backdrop-blur-md">
      <h3 className="text-xl font-bold text-purple-300 tracking-widest mb-6">
        FILTER VAULT
      </h3>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <input
          type="text"
          placeholder="Filter by Title"
          value={filters.title}
          onChange={(e) => setFilters({ ...filters, title: e.target.value })}
          className="p-3 rounded-lg bg-black/60 border border-purple-700/40 text-purple-200"
        />

        <input
          type="text"
          placeholder="Filter by Origin"
          value={filters.origin}
          onChange={(e) => setFilters({ ...filters, origin: e.target.value })}
          className="p-3 rounded-lg bg-black/60 border border-purple-700/40 text-purple-200"
        />

        <input
          type="text"
          placeholder="Filter by Tag"
          value={filters.tag}
          onChange={(e) => setFilters({ ...filters, tag: e.target.value })}
          className="p-3 rounded-lg bg-black/60 border border-purple-700/40 text-purple-200"
        />
      </div>
    </div>
  );
}
