"use client";

export default function VaultTags({ tags }) {
  return (
    <div className="flex flex-wrap gap-2 mt-4">
      {tags.map((tag, i) => (
        <span
          key={i}
          className="px-3 py-1 text-xs rounded-full bg-purple-700/30 text-purple-300 border border-purple-500/40 tracking-widest"
        >
          {tag.toUpperCase()}
        </span>
      ))}
    </div>
  );
}
