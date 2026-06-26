export default function PremiumToggle({ isPremium, setIsPremium }) {
  return (
    <div className="flex items-center justify-center mt-10">
      <div
        onClick={() => setIsPremium(!isPremium)}
        className={`relative w-24 h-12 rounded-full cursor-pointer transition-all duration-300 
          ${isPremium ? "bg-gradient-to-r from-purple-600 to-purple-400" : "bg-zinc-800"}
        `}
      >
        {/* Holographic glow ring */}
        <div
          className={`absolute inset-0 rounded-full opacity-40 blur-xl transition-all duration-300
            ${isPremium ? "bg-purple-500" : "bg-transparent"}
          `}
        ></div>

        {/* Toggle knob */}
        <div
          className={`absolute top-1 w-10 h-10 rounded-full bg-black flex items-center justify-center 
            border-2 transition-all duration-300
            ${isPremium ? "left-13 border-purple-400" : "left-1 border-zinc-600"}
          `}
        >
          <span
            className={`text-xs font-bold transition-all duration-300
              ${isPremium ? "text-purple-300" : "text-zinc-500"}
            `}
          >
            {isPremium ? "ON" : "OFF"}
          </span>
        </div>
      </div>
    </div>
  );
}
