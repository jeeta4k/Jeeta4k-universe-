export default function CrimsonButton({ label }) {
  return (
    <button
      className="px-6 py-3 bg-[#b11226] text-white font-semibold rounded-md hover:bg-[#8a0f1a] transition-all shadow-[0_0_15px_#b11226]"
    >
      {label}
    </button>
  );
}

