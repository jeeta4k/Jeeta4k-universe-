"use client";

export default function VaultCategories({ category }) {
  return (
    <h4 className="text-2xl font-bold text-purple-400 tracking-widest mb-6 mt-12 border-b border-purple-700/40 pb-2">
      {category}
    </h4>
  );
}
