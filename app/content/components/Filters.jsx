export default function Filters() {
  const filters = ["All", "Aviation", "Sports", "Viral Clips", "Personal"];

  return (
    <div className="flex gap-3 overflow-x-auto pb-2">
      {filters.map((filter) => (
        <button
          key={filter}
          className="px-4 py-2 rounded-full border border-gray-700 bg-black/60 text-sm text-gray-300 hover:border-yellow-400 hover:text-yellow-300 transition whitespace-nowrap"
        >
          {filter}
        </button>
      ))}
    </div>
  );
}
